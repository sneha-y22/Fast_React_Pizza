// src/features/order/OrderItem.test.jsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import OrderItem from './OrderItem';
import { formatCurrency } from '../../utils/helpers';

describe('OrderItem component', () => {
  const item = {
    pizzaId: 1,
    name: 'Margherita',
    quantity: 2,
    totalPrice: 250,
  };

  test('renders quantity × name (robust to split text nodes)', () => {
    render(
      <OrderItem item={item} isLoadingIngredients={false} ingredients={[]} />
    );

    // Find the element that contains the pizza name
    const nameNode = screen.getByText('Margherita');
    expect(nameNode).toBeInTheDocument();

    // The quantity is rendered in a sibling <span> inside the same <p>.
    // Locate the closest paragraph (<p>) and assert it contains the quantity marker.
    const parentP = nameNode.closest('p') || nameNode;
    expect(parentP).toHaveTextContent(/2×/);
  });

  test('renders formatted price', () => {
    render(
      <OrderItem item={item} isLoadingIngredients={false} ingredients={[]} />
    );
    expect(
      screen.getByText(formatCurrency(item.totalPrice))
    ).toBeInTheDocument();
  });

  test('shows Loading... when ingredients are loading', () => {
    render(
      <OrderItem item={item} isLoadingIngredients={true} ingredients={[]} />
    );
    expect(screen.getByText(/loading\.\.\./i)).toBeInTheDocument();
  });

  test('shows joined ingredients when provided', () => {
    const ingredients = ['cheese', 'tomato', 'basil'];
    render(
      <OrderItem
        item={item}
        isLoadingIngredients={false}
        ingredients={ingredients}
      />
    );
    expect(screen.getByText(/cheese,\s*tomato,\s*basil/i)).toBeInTheDocument();
  });
});
