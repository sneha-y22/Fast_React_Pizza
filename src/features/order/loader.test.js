// src/features/order/loader.test.js
import { loader } from './Order';
import { getOrder } from '../../services/apiRestaurant';

jest.mock('../../services/apiRestaurant', () => ({
  getOrder: jest.fn(),
}));

describe('Order loader', () => {
  test('calls getOrder with orderId and returns the order', async () => {
    const fake = { id: 'ORD999', foo: 'bar' };
    getOrder.mockResolvedValue(fake);

    const result = await loader({ params: { orderId: 'ORD999' } });

    expect(getOrder).toHaveBeenCalledTimes(1);
    expect(getOrder).toHaveBeenCalledWith('ORD999');
    expect(result).toEqual(fake);
  });
});
