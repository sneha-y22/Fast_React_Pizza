// jest.config.cjs
module.exports = {
  testEnvironment: 'jsdom',
  setupFiles: ['<rootDir>/src/testEnvSetup.js'],
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/build/'],
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest',
  },
  // By default jest ignores node_modules; this tells jest to transform the listed ESM packages.
  transformIgnorePatterns: [
    '/node_modules/(?!(msw|@mswjs/interceptors|until-async|whatwg-fetch|node-libs-browser|abortcontroller-polyfill)/)',
  ],
  moduleFileExtensions: ['js', 'jsx', 'json', 'node'],
};
