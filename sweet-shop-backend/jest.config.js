module.exports = {
  testEnvironment: "node",
  testMatch: ["**/tests/**/*.test.js"],
  clearMocks: true,
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"]
};
