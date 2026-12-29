import { describe, equal, expect, it } from "typroof";

import type {
  Arg0,
  Call1W,
  Compose,
  Curry,
  Param0,
  Params,
  PartialApply,
  RetType,
  Tupled,
  TypeLambda,
  TypeLambda1,
  Untupled,
} from "../src";

interface Tree {
  children: Tree[];
}

interface Leaf extends TypeLambda<[input: string], "leaf"> {
  return: "leaf";
}
interface Pair<
  L extends TypeLambda<never, unknown>,
  R extends TypeLambda<never, unknown>,
> extends TypeLambda {
  signature: (input: Param0<L>, depth: number) => [RetType<L>, RetType<R>];
}
interface PairTuple<
  L extends TypeLambda<never, unknown>,
  R extends TypeLambda<never, unknown>,
> extends TypeLambda {
  signature: (args: [Param0<L>, number]) => [RetType<L>, RetType<R>];
}
interface First extends TypeLambda1<readonly unknown[], unknown> {
  return: Arg0<this>[0];
}
/** Names the result, which would otherwise be infinite. */
interface ToTree<F extends TypeLambda<never, unknown>> extends TypeLambda {
  signature: (...args: Params<F>) => Tree;
}

describe("recursive `TypeLambda`s", () => {
  it("should work with `Tupled`", () => {
    type Parser = ToTree<Tupled<Pair<Leaf, Parser>>>;
    expect<Params<Parser>>().to(equal<[args: [input: string, depth: number]]>);
    expect<RetType<Parser>>().to(equal<Tree>);
  });

  it("should work with `Untupled`", () => {
    type Parser = ToTree<Untupled<PairTuple<Leaf, Parser>>>;
    expect<Params<Parser>>().to(equal<[string, number]>);
  });

  it("should work with `Curry`", () => {
    type Parser = ToTree<Curry<Pair<Leaf, Parser>>>;
    expect<Params<Parser>>().to(equal<[input: string]>);

    type Applied = ToTree<Call1W<Curry<Pair<Leaf, Applied>>, "a">>;
    expect<Params<Applied>>().to(equal<[depth: number]>);
  });

  it("should work with `PartialApply`", () => {
    type Parser = ToTree<PartialApply<Pair<Leaf, Parser>, ["a"]>>;
    expect<Params<Parser>>().to(equal<[depth: number]>);
  });

  it("should work with `Compose`", () => {
    type Parser = ToTree<Compose<First, PairTuple<Leaf, Parser>>>;
    expect<Params<Parser>>().to(equal<[args: [string, number]]>);
  });
});
