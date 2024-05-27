/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  collectCoverage: true,
  testPathIgnorePatterns: [
    "util/*",
    "dist/*",
  ],
  coveragePathIgnorePatterns: [
    "dist/*",
    "util/*"
  ]
};