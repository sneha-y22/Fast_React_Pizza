// src/mocks/server.js
const mswNode = require('msw/node');
const setupServer =
  mswNode.setupServer || (mswNode.default && mswNode.default.setupServer);

const { handlers } = require('./handlers');

if (!setupServer) {
  throw new Error(
    'Could not find setupServer export from msw/node. Ensure msw is installed.'
  );
}

const server = setupServer(...handlers);

module.exports = { server };
