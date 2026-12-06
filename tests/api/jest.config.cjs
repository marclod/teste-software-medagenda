module.exports = {
  testEnvironment: "node",
  testMatch: ["<rootDir>/*.test.cjs"],
  testTimeout: 45_000,
  reporters: [
    "default",
    ["jest-junit", { outputDirectory: "./reports", outputName: "jest-api.xml" }],
  ],
};
