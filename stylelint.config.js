import { defineStylistic, rules as stylisticDefaults } from "@stylistic/stylelint-config";

/**
 * Changes to the `@stylistic/stylelint-config` defaults, by short rule name.
 * Each one is set under both the CSS (`@stylistic/`) and SCSS (`@stylistic/scss/`) namespaces.
 */
const stylistic = {
    // Keep `} @else {` on one line, as the scss/at-if-* and scss/at-else-* rules require
    "block-closing-brace-newline-after": [
        "always",
        {
            ignoreAtRules: ["if", "else"],
        },
    ],
    "indentation": 4,
};

/** @type { import("stylelint").Config } */
export default {
    extends: [
        "stylelint-config-standard-scss",
        "stylelint-config-recommended-vue/scss",
        "@stylistic/stylelint-config",
        "stylelint-plugin-defensive-css/configs/recommended",
        "stylelint-plugin-logical-css/configs/recommended",
        "stylelint-config-clean-order",
    ],
    // Skips `nuxt generate` output. Stylelint doesn't read `.gitignore`.
    ignoreFiles: ["dist/**"],
    plugins: [
        "stylelint-declaration-block-no-ignored-properties",
    ],
    rules: {
        ...defineStylistic({ rules: stylistic }),
        ...defineStylistic({ syntax: "scss", rules: stylistic }),
        // Use the `stylelint-config-clean-order` version of this rule and except @else from `stylelint-config-standard-scss`
        "at-rule-empty-line-before": [
            "always",
            {
                ignore: ["first-nested", "blockless-after-same-name-blockless", "after-comment"],
                ignoreAtRules: ["else"],
                severity: "warning",
            },
        ],
        // Private custom properties (only read by the component that declares them) start with an underscore
        "custom-property-pattern": "^_?[a-z][a-z0-9]*(-[a-z0-9]+)*$",
        "defensive-css/no-fixed-sizes": [
            true,
            {
                "at-rules":
                    {
                        "@container": false,
                        "@media": false,
                    },
                "properties": {
                    "max-inline-size": false,
                },
                "severity": "error",
            },
        ],
        "defensive-css/require-background-repeat": null,
        "defensive-css/require-named-grid-lines": null,
        "defensive-css/require-prefers-reduced-motion": null,
        "defensive-css/require-pure-selectors": null,
        "plugin/declaration-block-no-ignored-properties": true,
        // Allow ICSS `:export` blocks
        // https://github.com/css-modules/icss#export
        "property-no-unknown": [
            true,
            {
                ignoreSelectors: [":export"],
            },
        ],
        // SCSS-aware replacement for the core rule, with an exception for v-bind()
        "scss/declaration-property-value-no-unknown": [
            true,
            {
                ignoreProperties: { "/.*/": "/v-bind\\(.+\\)/" },
            },
        ],
        "selector-class-pattern": "^(?:[a-z]+(-[a-z0-9]+)*|[a-z]+([A-Z][a-z0-9]*)*)(?:__(?:[a-z]+(-[a-z0-9]+)*))?(?:--(?:[a-z]+(-[a-z0-9]+)*))?$",
        // Allow Vue's scoped style selectors, CSS modules' `:global` and ICSS `:export`
        // This replaces the `stylelint-config-recommended-vue` list, so `deep` and `slotted` are repeated here
        "selector-pseudo-class-no-unknown": [
            true,
            {
                ignorePseudoClasses: ["deep", "export", "global", "slotted"],
            },
        ],
    },
    overrides: [
        // `@stylistic/stylelint-config` only applies its `scss/` rules to `.scss` files.
        // The CSS rules report an error on `<style lang="scss">` blocks in Vue SFCs, so those files get the SCSS set too.
        {
            files: ["**/*.vue"],
            rules: defineStylistic({
                syntax: "scss",
                rules: {
                    ...stylisticDefaults,
                    ...stylistic,
                },
            }),
        },
    ],
};
