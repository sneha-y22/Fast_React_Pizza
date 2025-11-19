/**
 * @jest-environment jsdom
 */

import { configureStore } from '@reduxjs/toolkit';

// We'll import the slice module under test
import reducer, { updateName, fetchAddress } from './userSlice';

// Mock the geocoding service module used inside the thunk
jest.mock('../../services/apiGeocoding', () => ({
  getAddress: jest.fn(),
}));

const { getAddress } = require('../../services/apiGeocoding');

describe('userSlice reducer & fetchAddress thunk', () => {
  const createStore = (preloadedState) =>
    configureStore({
      reducer: { user: reducer },
      preloadedState,
    });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('updateName reducer updates username', () => {
    const initialState = undefined; // reducer will use its own initialState
    const store = createStore();

    // dispatch the action
    store.dispatch(updateName('Sneha'));

    expect(store.getState().user.username).toBe('Sneha');
  });

  test('fetchAddress: pending -> fulfilled updates state with position and address', async () => {
    // Mock navigator.geolocation.getCurrentPosition to call success callback
    global.navigator.geolocation = {
      getCurrentPosition: jest.fn((successCb) =>
        successCb({
          coords: { latitude: 12.34, longitude: 56.78 },
        })
      ),
    };

    // Mock getAddress to resolve to an address object
    getAddress.mockResolvedValue({
      locality: 'Sector 7',
      city: 'Bhiwadi',
      postcode: '301019',
      countryName: 'India',
    });

    const store = createStore();

    // Dispatch thunk but don't await yet; pending will be set synchronously
    const promise = store.dispatch(fetchAddress());

    // pending should be applied immediately
    expect(store.getState().user.status).toBe('loading');

    // wait for thunk to finish
    await promise;

    const state = store.getState().user;
    expect(state.status).toBe('idle');
    expect(state.position).toEqual({ latitude: 12.34, longitude: 56.78 });
    expect(state.address).toBe('Sector 7, Bhiwadi 301019, India');
    expect(getAddress).toHaveBeenCalledTimes(1);
  });

  test('fetchAddress: rejected when geolocation fails -> sets status "error" and error message', async () => {
    // Mock geolocation to call error callback
    global.navigator.geolocation = {
      getCurrentPosition: jest.fn((_, errorCb) =>
        errorCb(new Error('User denied geolocation'))
      ),
    };

    // Make getAddress irrelevant / not called
    getAddress.mockResolvedValue({});

    const store = createStore();

    const resultAction = await store.dispatch(fetchAddress());

    // thunk should have rejected
    expect(resultAction.type).toMatch(/\/rejected$/);

    const state = store.getState().user;
    expect(state.status).toBe('error');
    expect(state.error).toBe(
      'There was a problem getting your address. Make sure to fill this field!'
    );
  });

  test('fetchAddress: rejected when getAddress throws -> sets status "error"', async () => {
    // geolocation works
    global.navigator.geolocation = {
      getCurrentPosition: jest.fn((successCb) =>
        successCb({
          coords: { latitude: 1, longitude: 2 },
        })
      ),
    };

    // make getAddress throw
    getAddress.mockRejectedValue(new Error('API down'));

    const store = createStore();

    const resultAction = await store.dispatch(fetchAddress());

    expect(resultAction.type).toMatch(/\/rejected$/);

    const state = store.getState().user;
    expect(state.status).toBe('error');
    expect(state.error).toBe(
      'There was a problem getting your address. Make sure to fill this field!'
    );
  });
});
