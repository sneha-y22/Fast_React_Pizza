/**
 * @jest-environment node
 */

import express from 'express';
import request from 'supertest';

describe('POST /api/create-payment-intent (payment route)', () => {
  // we'll inject a mock for Stripe before importing the router
  let mockCreate;
  let StripeMock;
  let router;

  beforeEach(() => {
    // reset node module cache so our mock is used when router is imported
    jest.resetModules();

    // create a controllable mock for paymentIntents.create
    mockCreate = jest.fn();

    // mock Stripe constructor to return object with paymentIntents.create
    StripeMock = jest.fn(() => ({
      paymentIntents: {
        create: mockCreate,
      },
    }));

    // mock the 'stripe' module to use our StripeMock
    jest.doMock('stripe', () => {
      return StripeMock;
    });

    // Now import the router (it will use our mocked 'stripe' module)
    // eslint-disable-next-line global-require
    router =
      require('../routes/payment').default || require('../routes/payment');
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.dontMock('stripe');
  });

  function makeApp() {
    const app = express();
    // ensure JSON parsing matches your real route's middleware
    app.use(express.json());
    // mount the router at /api
    app.use('/api', router);
    return app;
  }

  it('creates a PaymentIntent and returns clientSecret on success', async () => {
    // arrange: mock Stripe to return a paymentIntent with client_secret
    const fakeClientSecret = 'cs_test_123';
    mockCreate.mockResolvedValue({
      id: 'pi_123',
      client_secret: fakeClientSecret,
    });

    const app = makeApp();

    const payload = {
      amount: 12.5, // in your route this is multiplied by 100
      currency: 'inr',
      customerName: 'Jane Doe',
      customerAddress: {
        line1: '123 St',
        city: 'Bhiwadi',
        postal_code: '301019',
      },
    };

    // act
    const res = await request(app)
      .post('/api/create-payment-intent')
      .send(payload)
      .set('Accept', 'application/json');

    // assert
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ clientSecret: fakeClientSecret });

    // verify stripe constructor was called with SECRET key (router passes process.env)
    // Stripe constructor is invoked inside route file; ensure it was called
    expect(StripeMock).toHaveBeenCalledTimes(1);

    // verify paymentIntents.create called with expected shape
    expect(mockCreate).toHaveBeenCalledTimes(1);
    const calledWith = mockCreate.mock.calls[0][0];
    expect(calledWith.currency).toBe('inr');
    // amount multiplied by 100 and rounded
    expect(calledWith.amount).toBe(Math.round(payload.amount * 100));
    expect(calledWith.automatic_payment_methods).toEqual({ enabled: true });
    expect(calledWith.shipping).toBeDefined();
    expect(calledWith.description).toContain('Jane Doe');
  });

  it('returns 400 when amount is missing', async () => {
    const app = makeApp();

    const res = await request(app)
      .post('/api/create-payment-intent')
      .send({ currency: 'inr' })
      .set('Accept', 'application/json');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Amount is required' });
    expect(mockCreate).not.toHaveBeenCalled();
  });

  it('returns 400 and error message when Stripe throws', async () => {
    // arrange: make Stripe throw an error
    mockCreate.mockRejectedValue(new Error('Stripe: invalid_request'));

    const app = makeApp();

    const payload = { amount: 5, currency: 'inr' };

    const res = await request(app)
      .post('/api/create-payment-intent')
      .send(payload)
      .set('Accept', 'application/json');

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
    // the route forwards err.message so it should contain 'Stripe: invalid_request'
    expect(res.body.error).toMatch(/Stripe: invalid_request/);
    expect(mockCreate).toHaveBeenCalled();
  });
});
