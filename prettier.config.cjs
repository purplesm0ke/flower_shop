/** @type {import("prettier").Config} */
module.exports = {
    semi: true,
    singleQuote: false,
    printWidth: 100,
    tabWidth: 2,
    useTabs: false,
    trailingComma: "es5",
    bracketSpacing: true,
    bracketSameLine: false,
    arrowParens: "always",
    quoteProps: "as-needed",
    jsxSingleQuote: true,

    proseWrap: "preserve",
    htmlWhitespaceSensitivity: "css",

    plugins: [require.resolve("prettier-plugin-tailwindcss")],

    tailwindFunctions: ["clsx", "cva"],
};
