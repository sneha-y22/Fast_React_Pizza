import axios from 'axios';
import { createPaymentIntent } from './apiPayment';

jest.mock('axios');

describe('createPaymentIntent API Service', () => {
  const API_URL = 'http://localhost:5000/api/create-payment-intent';

  it('should send POST request and return clientSecret on success', async () => {
    const mockOrder = { amount: 5000 };
    const mockResponse = { data: { clientSecret: 'abc123' } };

    axios.post.mockResolvedValueOnce(mockResponse);

    const result = await createPaymentIntent(mockOrder);

    expect(axios.post).toHaveBeenCalledWith(
      API_URL,
      mockOrder,
      expect.objectContaining({
        headers: { 'Content-Type': 'application/json' },
      })
    );
    expect(result).toEqual(mockResponse.data);
  });

  it('should throw correct error when backend sends an error response', async () => {
    const mockError = {
      response: {
        status: 400,
        data: { error: 'Invalid amount' },
      },
    };

    axios.post.mockRejectedValueOnce(mockError);

    await expect(createPaymentIntent({ amount: 0 })).rejects.toThrow(
      'Invalid amount'
    );
  });

  it('should throw error when no response received from backend', async () => {
    const mockError = { request: {} };

    axios.post.mockRejectedValueOnce(mockError);

    await expect(createPaymentIntent({ amount: 5000 })).rejects.toThrow(
      'No response received from backend.'
    );
  });

  it('should throw generic error when something else fails', async () => {
    const mockError = new Error('Something went wrong');

    axios.post.mockRejectedValueOnce(mockError);

    await expect(createPaymentIntent({ amount: 5000 })).rejects.toThrow(
      'Something went wrong'
    );
  });
});
