import antfu from "@antfu/eslint-config";

export default antfu(
    {
        formatters: {
            css: false,
        },
        languageOptions: {
            parserOptions: {
                projectService: true,
            },
        },
        rules: {
            "antfu/if-newline": "off",
            "no-console": "warn",
            "symbol-description": "off",
            // Safari drops list semantics under `list-style: none`, so `role="list"` restores them.
            "vue-a11y/no-redundant-roles": [
                "error",
                {
                    ol: ["list"],
                    ul: ["list"],
                },
            ],
        },
        stylistic: {
            indent: 4,
            quotes: "double",
            semi: true,
        },
        typescript: {
            overrides: {
                "ts/consistent-type-definitions": "off",
                "ts/naming-convention": [
                    "error",
                    {
                        selector: "typeParameter",
                        format: ["PascalCase"],
                    },
                ],
            },
        },
        vue: {
            a11y: true,
        },
    },
);
