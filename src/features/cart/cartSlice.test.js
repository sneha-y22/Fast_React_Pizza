// src/features/cart/cartSlice.test.js
import cartReducer, {
  addItem,
  deleteItem,
  increaseItemQuantity,
  decreaseItemQuantity,
  clearCart,
  getCart,
  getTotalCartQuantity,
  getTotalCartPrice,
  getCurrentQuantityById,
} from './cartSlice';

describe('cartSlice reducer & selectors', () => {
  const initialState = { cart: [] };

  const sampleItem = {
    pizzaId: 12,
    name: 'Mediterranean',
    quantity: 2,
    unitPrice: 16,
    totalPrice: 32,
  };

  test('should return the initial state when passed an unknown action', () => {
    const next = cartReducer(undefined, { type: 'unknown' });
    expect(next).toEqual(initialState);
  });

  test('addItem should add a new item to cart', () => {
    const next = cartReducer(initialState, addItem(sampleItem));
    expect(next.cart).toHaveLength(1);
    expect(next.cart[0]).toEqual(sampleItem);
  });

  test('deleteItem should remove item by pizzaId', () => {
    const state = { cart: [sampleItem] };
    const next = cartReducer(state, deleteItem(sampleItem.pizzaId));
    expect(next.cart).toHaveLength(0);
  });

  test('increaseItemQuantity should increment quantity and update totalPrice', () => {
    const item = { ...sampleItem }; // quantity 2, unitPrice 16, totalPrice 32
    const state = { cart: [item] };
    const next = cartReducer(state, increaseItemQuantity(item.pizzaId));

    expect(next.cart[0].quantity).toBe(3);
    expect(next.cart[0].totalPrice).toBe(3 * item.unitPrice);
  });

  test('decreaseItemQuantity should decrement quantity and update totalPrice', () => {
    const item = { ...sampleItem }; // quantity 2
    const state = { cart: [item] };
    const next = cartReducer(state, decreaseItemQuantity(item.pizzaId));

    expect(next.cart[0].quantity).toBe(1);
    expect(next.cart[0].totalPrice).toBe(1 * item.unitPrice);
  });

  test('decreaseItemQuantity deletes item when quantity reaches 0', () => {
    const item = {
      ...sampleItem,
      quantity: 1,
      totalPrice: 1 * sampleItem.unitPrice,
    };
    const state = { cart: [item] };
    const next = cartReducer(state, decreaseItemQuantity(item.pizzaId));

    // quantity becomes 0 and slice calls deleteItem, so item should be removed
    expect(next.cart).toHaveLength(0);
  });

  test('clearCart empties the cart', () => {
    const state = { cart: [sampleItem] };
    const next = cartReducer(state, clearCart());
    expect(next.cart).toEqual([]);
  });

  // ---------- selectors ----------
  test('getCart selector returns cart array', () => {
    // Root state shape expected by the selector is { cart: { cart: [...] } }
    const rootState = { cart: { cart: [sampleItem] } };
    expect(getCart(rootState)).toEqual([sampleItem]);
  });

  test('getTotalCartQuantity returns correct sum', () => {
    const items = [
      { pizzaId: 1, quantity: 2, totalPrice: 40 },
      { pizzaId: 2, quantity: 3, totalPrice: 60 },
    ];
    const rootState = { cart: { cart: items } };
    expect(getTotalCartQuantity(rootState)).toBe(5);
  });

  test('getTotalCartPrice returns correct sum', () => {
    const items = [
      { pizzaId: 1, quantity: 2, totalPrice: 40 },
      { pizzaId: 2, quantity: 3, totalPrice: 60 },
    ];
    const rootState = { cart: { cart: items } };
    expect(getTotalCartPrice(rootState)).toBe(100);
  });

  test('getCurrentQuantityById returns quantity for existing id and 0 for missing', () => {
    const items = [
      { pizzaId: 1, quantity: 2 },
      { pizzaId: 2, quantity: 5 },
    ];
    const rootState = { cart: { cart: items } };

    const selectorFor1 = getCurrentQuantityById(1);
    const selectorForMissing = getCurrentQuantityById(999);

    expect(selectorFor1(rootState)).toBe(2);
    expect(selectorForMissing(rootState)).toBe(0);
  });
});
