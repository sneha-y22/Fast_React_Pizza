// src/setupTests.js
// Test environment setup that runs AFTER jest has been configured (setupFilesAfterEnv).

require('@testing-library/jest-dom');
require('whatwg-fetch');

// NOTE: MSW (mock server) is temporarily disabled here because some MSW builds
// can cause ESM/CJS interop problems in certain Jest setups. Your component/unit
// tests that mock react-redux don't need MSW — so disabling it gets tests running.
// If you want MSW later, see the "Re-enable MSW" section below.

// If you later need MSW, uncomment these lines and ensure msw is compatible with your Jest setup.
// const { server } = require('./mocks/server');
// beforeAll(() => server.listen());
// afterEach(() => server.resetHandlers());
// afterAll(() => server.close());
