// src/features/user/CreateUser.test.jsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// Mock react-redux useDispatch BEFORE importing component
jest.mock('react-redux', () => ({
  useDispatch: jest.fn(),
}));

// Mock react-router-dom useNavigate
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: jest.fn(),
}));

// Mock UI Button to a plain button so tests can query it easily
jest.mock('../../ui/Button', () => (props) => (
  // forward onClick so the form submit still works (button inside form acts as submit)
  <button data-testid="ui-button" {...props}>
    {props.children}
  </button>
));

// Import after mocks
import CreateUser from './CreateUser';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { updateName } from './userSlice';

// Make updateName deterministic for assertion (it's an action creator)
jest.mock('./userSlice', () => ({
  updateName: (name) => ({ type: 'user/updateName', payload: name }),
}));

describe('CreateUser component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders input with placeholder', () => {
    // Provide a no-op dispatch so render doesn't blow up
    useDispatch.mockReturnValue(() => {});
    const mockNavigate = jest.fn();
    useNavigate.mockReturnValue(mockNavigate);

    render(<CreateUser />);

    const input = screen.getByPlaceholderText(/your full name/i);
    expect(input).toBeInTheDocument();

    // button shouldn't be visible initially (username is empty)
    expect(screen.queryByTestId('ui-button')).toBeNull();
  });

  test('typing shows Start ordering button and submit dispatches & navigates', async () => {
    const mockDispatch = jest.fn();
    useDispatch.mockReturnValue(mockDispatch);

    const mockNavigate = jest.fn();
    useNavigate.mockReturnValue(mockNavigate);

    render(<CreateUser />);

    const user = userEvent.setup();
    const input = screen.getByPlaceholderText(/your full name/i);

    await user.type(input, 'Sneha Yadav');

    // button should now be visible
    const btn = await screen.findByTestId('ui-button');
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveTextContent(/start ordering/i);

    // submit the form by clicking the button
    await user.click(btn);

    // dispatch should be called with updateName('Sneha Yadav') action
    expect(mockDispatch).toHaveBeenCalledTimes(1);
    expect(mockDispatch).toHaveBeenCalledWith(updateName('Sneha Yadav'));

    // navigate should be called to '/menu'
    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith('/menu');
  });

  test('submitting when username is empty does nothing', async () => {
    const mockDispatch = jest.fn();
    useDispatch.mockReturnValue(mockDispatch);

    const mockNavigate = jest.fn();
    useNavigate.mockReturnValue(mockNavigate);

    render(<CreateUser />);

    // no typing, no button present, but try submitting via Enter on input
    const input = screen.getByPlaceholderText(/your full name/i);

    const user = userEvent.setup();
    await user.type(input, '{Enter}');

    // neither dispatch nor navigate should be called
    expect(mockDispatch).not.toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
