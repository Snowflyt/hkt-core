// @ts-check

import { RuleConfigSeverity } from "@commitlint/types";

/**
 * @typedef {object} Parsed
 * @property {?string} emoji The emoji at the beginning of the commit message.
 * @property {?string} type The type of the commit message.
 * @property {?string} scope The scope of the commit message.
 * @property {?string} subject The subject of the commit message.
 */

const emojiEnum = /** @type {const} */ ([
  RuleConfigSeverity.Error,
  "always",
  {
    "🎉": ["init", "Project initialization"],
    "✨": ["feat", "Adding new features"],
    "🐞": ["fix", "Fixing bugs"],
    "📃": ["docs", "Modify documentation only"],
    "🌈": [
      "style",
      "Only the spaces, formatting indentation, commas, etc. were changed, not the code logic",
    ],
    "🦄": ["refactor", "Code refactoring, no new features added or bugs fixed"],
    "🎈": ["perf", "Optimization-related, such as improving performance, experience"],
    "🧪": ["test", "Adding or modifying test cases"],
    "🔧": [
      "build",
      "Dependency-related content, such as Webpack, Vite, Rollup, npm, package.json, etc.",
    ],
    "🐎": ["ci", "CI configuration related, e.g. changes to k8s, docker configuration files"],
    "🐳": ["chore", "Other modifications, e.g. modify the configuration file"],
    "↩": ["revert", "Rollback to previous version"],
  },
]);

/** @satisfies {import('@commitlint/types').UserConfig} */
const config = {
  parserPreset: {
    parserOpts: {
      headerPattern:
        /^(?<emoji>\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff]) (?<type>\w+)(?:\((?<scope>.*)\))?!?: (?<subject>(?:(?!#).)*(?:(?!\s).))$/,
      headerCorrespondence: ["emoji", "type", "scope", "subject"],
    },
  },
  plugins: [
    {
      rules: {
        "header-match-git-commit-message-with-emoji-pattern": (parsed) => {
          const { emoji, scope, subject, type } = /** @type {Parsed} */ (
            /** @type {unknown} */ (parsed)
          );
          if (emoji === null && type === null && scope === null && subject === null)
            return [
              false,
              'header must be in format "<emoji> <type>(<scope>?): <subject>", e.g:\n' +
                "    - 🎉 init: Initial commit\n" +
                "    - ✨ feat(assertions): Add assertions\n" +
                "   ",
            ];
          return [true, ""];
        },
        "emoji-enum": (parsed, _, value) => {
          const { emoji } = /** @type {Parsed} */ (/** @type {unknown} */ (parsed));
          const emojisObject = /** @type {typeof emojiEnum[2]} */ (/** @type {unknown} */ (value));
          if (emoji && !Object.keys(emojisObject).includes(emoji)) {
            return [
              false,
              "emoji must be one of:\n" +
                Object.entries(emojisObject)
                  .map(([emoji, [type, description]]) => `    ${emoji} ${type} - ${description}`)
                  .join("\n") +
                "\n   ",
            ];
          }
          return [true, ""];
        },
      },
    },
  ],
  rules: {
    "header-match-git-commit-message-with-emoji-pattern": [RuleConfigSeverity.Error, "always"],
    "body-leading-blank": [RuleConfigSeverity.Error, "always"],
    "footer-leading-blank": [RuleConfigSeverity.Error, "always"],
    "header-max-length": [RuleConfigSeverity.Error, "always", 72],
    "scope-case": [RuleConfigSeverity.Error, "always", ["lower-case", "upper-case"]],
    "subject-case": [RuleConfigSeverity.Error, "always", "sentence-case"],
    "subject-empty": [RuleConfigSeverity.Error, "never"],
    "subject-exclamation-mark": [RuleConfigSeverity.Error, "never"],
    "subject-full-stop": [RuleConfigSeverity.Error, "never", "."],
    "emoji-enum": emojiEnum,
    "type-case": [RuleConfigSeverity.Error, "always", "lower-case"],
    "type-empty": [RuleConfigSeverity.Error, "never"],
    "type-enum": [
      RuleConfigSeverity.Error,
      "always",
      [
        "init",
        "feat",
        "fix",
        "docs",
        "style",
        "refactor",
        "perf",
        "test",
        "build",
        "ci",
        "chore",
        "revert",
      ],
    ],
  },
};

export default config;
