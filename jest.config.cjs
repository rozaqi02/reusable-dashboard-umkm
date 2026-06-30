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

  // Pastikan Jest resolve module dari node_modules project ini
  moduleDirectories: ["node_modules"],

  // Setup jest-dom matchers (@testing-library/jest-dom)
  setupFilesAfterEnv: ["@testing-library/jest-dom"],

  // Mock CSS imports
  moduleNameMapper: {
    "\\.(css|less|scss)$": "<rootDir>/tests/__mocks__/styleMock.cjs",
  },

  transformIgnorePatterns: [
    "/node_modules/(?!(@testing-library)/)",
  ],
};
