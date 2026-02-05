const fs = require('fs');
const path = require('path');

const possibleRoots = ['<rootDir>/libs', '<rootDir>/services'];
const roots = possibleRoots.filter((r: string) => {
  const p = r.replace('<rootDir>', __dirname);
  return fs.existsSync(path.resolve(p));
});

module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots,
  testMatch: ['**/*.spec.ts'],
  collectCoverageFrom: ['**/*.ts', '!**/*.spec.ts', '!**/node_modules/**', '!**/dist/**'],
  coverageDirectory: './coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  moduleNameMapper: {
    '^@tradeflow/shared$': '<rootDir>/libs/shared/src',
    '^@tradeflow/database$': '<rootDir>/libs/database/src',
    '^@tradeflow/messaging$': '<rootDir>/libs/messaging/src',
  },
  moduleFileExtensions: ['js', 'json', 'ts'],
  transform: {
    '^.+\\.ts$': 'ts-jest',
  },
};
