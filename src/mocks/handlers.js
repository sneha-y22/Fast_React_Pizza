// src/mocks/handlers.js
// Defensive require so this works regardless of how msw exports are shaped
const msw = require('msw');
const rest = msw.rest || (msw.default && msw.default.rest);

if (!rest) {
  throw new Error(
    'Could not find `rest` export from msw. Ensure msw is installed.'
  );
}

const handlers = [
  rest.get('/api/pizzas', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json([{ id: 1, name: 'Margherita' }]));
  }),

  // add other handlers here
];

module.exports = { handlers };
