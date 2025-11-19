// src/features/menu/Menu.test.jsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import { useLoaderData } from 'react-router-dom';
import Menu from './Menu';

// Mock useLoaderData
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useLoaderData: jest.fn(),
}));

// Mock MenuItem to isolate Menu
jest.mock('./MenuItem', () => jest.fn(() => <div>MockMenuItem</div>));

import MenuItem from './MenuItem';

describe('Menu component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders menu items from loader', () => {
    const mockMenu = [
      { id: 101, name: 'A' },
      { id: 102, name: 'B' },
      { id: 103, name: 'C' },
    ];
    useLoaderData.mockReturnValue(mockMenu);

    render(<Menu />);

    // MenuItem should be called per menu item
    expect(MenuItem).toHaveBeenCalledTimes(3);

    // mocked DOM nodes should appear
    const items = screen.getAllByText('MockMenuItem');
    expect(items).toHaveLength(3);
  });

  test('ul has the expected top border style', () => {
    useLoaderData.mockReturnValue([]);
    const { container } = render(<Menu />);
    const ul = container.querySelector('ul');
    expect(ul).toBeInTheDocument();
    expect(ul).toHaveStyle('border-top: 1px solid #e7e5e4');
  });
});
