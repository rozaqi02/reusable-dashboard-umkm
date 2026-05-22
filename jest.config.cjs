/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "jsdom",

  transform: {
    "^.+\\.jsx?$": "babel-jest",
  },
  moduleFileExtensions: ["js", "jsx", "json"],
  testMatch: [
    "<rootDir>/tests/**/*.test.{js,jsx}",
  ],
  transformIgnorePatterns: [
    "/node_modules/(?!(@testing-library)/)",
  ],
};
