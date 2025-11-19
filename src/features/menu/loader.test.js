// src/features/menu/loader.test.js
import { loader } from './Menu'; // fixed: same-folder import
import { getMenu } from '../../services/apiRestaurant';

jest.mock('../../services/apiRestaurant', () => ({
  getMenu: jest.fn(),
}));

describe('Menu loader', () => {
  test('calls getMenu and returns its result', async () => {
    const mockData = [{ id: 1, name: 'X' }];
    getMenu.mockResolvedValue(mockData);

    const result = await loader();

    expect(getMenu).toHaveBeenCalledTimes(1);
    expect(result).toEqual(mockData);
  });
});
