const config = {
  plugins: ["prettier-plugin-tailwindcss"],
  arrowParens: "always",
  singleQuote: false,
  semi: true,
  trailingComma: "all",
  tabWidth: 2,
  printWidth: 100,
  tailwindcss: {
    tailwindFunctions: ["clsx"],
  },
};

export default config;
