require('dotenv').config();

module.exports = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': [
      '<rootDir>/node_modules/babel-jest',
      { configFile: './babel.config.testing.js' },
    ],
  },
  moduleNameMapper: {
    '^.+\\.(css|less|scss)$': 'identity-obj-proxy',
    '^@/repositories/(.*)$': '<rootDir>/src/repositories/$1',
    '^@/schemas/(.*)$': '<rootDir>/src/schemas/$1',
  },
};
