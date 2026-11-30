export default [
  { ignores: ["dist/"] },
  {
    files: ["**/*.js"],
    rules: {
      "no-unused-vars": "error",
      "no-var": "error",
      "prefer-const": "error",
      eqeqeq: "error",
    },
  },
];
