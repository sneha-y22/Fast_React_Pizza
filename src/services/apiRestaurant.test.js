/**
 * @jest-environment jsdom
 */

import { getMenu, getOrder, createOrder, updateOrder } from './apiRestaurant';

const API_BASE = 'https://react-fast-pizza-api.jonas.io/api';

describe('apiRestaurant service', () => {
  beforeEach(() => {
    // reset any previous mocks
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  describe('getMenu', () => {
    it('returns data when fetch is ok', async () => {
      const mockData = [{ id: 1, name: 'Margherita' }];
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValue({ data: mockData }),
      });

      const result = await getMenu();

      expect(global.fetch).toHaveBeenCalledWith(`${API_BASE}/menu`);
      expect(result).toEqual(mockData);
    });

    it('throws when response is not ok', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
      });

      await expect(getMenu()).rejects.toThrow('Failed getting menu');
      expect(global.fetch).toHaveBeenCalledWith(`${API_BASE}/menu`);
    });
  });

  describe('getOrder', () => {
    it('returns order data when fetch is ok', async () => {
      const mockOrder = { id: 'ORD1', cart: [] };
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValue({ data: mockOrder }),
      });

      const result = await getOrder('ORD1');

      expect(global.fetch).toHaveBeenCalledWith(`${API_BASE}/order/ORD1`);
      expect(result).toEqual(mockOrder);
    });

    it('throws when order not found (not ok)', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
      });

      await expect(getOrder('MISSING')).rejects.toThrow(
        "Couldn't find order #MISSING"
      );
      expect(global.fetch).toHaveBeenCalledWith(`${API_BASE}/order/MISSING`);
    });
  });

  describe('createOrder', () => {
    it('returns data on successful POST', async () => {
      const newOrder = { cart: [{ pizzaId: 1 }], name: 'Test' };
      const returned = { id: 'ORD123', ...newOrder };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValue({ data: returned }),
      });

      const res = await createOrder(newOrder);

      expect(global.fetch).toHaveBeenCalledWith(`${API_BASE}/order`, {
        method: 'POST',
        body: JSON.stringify(newOrder),
        headers: { 'Content-Type': 'application/json' },
      });
      expect(res).toEqual(returned);
    });

    it('throws "Failed creating your order" when server responds not ok', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
      });

      await expect(createOrder({})).rejects.toThrow(
        'Failed creating your order'
      );
      expect(global.fetch).toHaveBeenCalledWith(
        `${API_BASE}/order`,
        expect.any(Object)
      );
    });

    it('throws "Failed creating your order" when fetch throws', async () => {
      global.fetch.mockRejectedValueOnce(new Error('network down'));

      await expect(createOrder({})).rejects.toThrow(
        'Failed creating your order'
      );
      expect(global.fetch).toHaveBeenCalledWith(
        `${API_BASE}/order`,
        expect.any(Object)
      );
    });
  });

  describe('updateOrder', () => {
    it('resolves when PATCH is ok (no return value expected)', async () => {
      global.fetch.mockResolvedValueOnce({ ok: true });

      const result = await updateOrder('ORD9', { priority: true });

      expect(global.fetch).toHaveBeenCalledWith(`${API_BASE}/order/ORD9`, {
        method: 'PATCH',
        body: JSON.stringify({ priority: true }),
        headers: { 'Content-Type': 'application/json' },
      });

      // updateOrder returns nothing on success
      expect(result).toBeUndefined();
    });

    it('throws "Failed updating your order" when patch response not ok', async () => {
      global.fetch.mockResolvedValueOnce({ ok: false });

      await expect(updateOrder('ORD9', { priority: true })).rejects.toThrow(
        'Failed updating your order'
      );

      expect(global.fetch).toHaveBeenCalledWith(
        `${API_BASE}/order/ORD9`,
        expect.any(Object)
      );
    });

    it('throws "Failed updating your order" when fetch throws', async () => {
      global.fetch.mockRejectedValueOnce(new Error('boom'));

      await expect(updateOrder('ORD9', { priority: true })).rejects.toThrow(
        'Failed updating your order'
      );

      expect(global.fetch).toHaveBeenCalledWith(
        `${API_BASE}/order/ORD9`,
        expect.any(Object)
      );
    });
  });
});
