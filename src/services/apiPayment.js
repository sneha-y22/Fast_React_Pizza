import axios from 'axios';

const API_URL = 'http://localhost:5000'; // 🔧 change to deployed backend URL if needed

export const createPaymentIntent = async (order) => {
  try {
    console.log('📦 Sending payment intent request:', order);

    const response = await axios.post(
      `${API_URL}/api/create-payment-intent`,
      order,
      {
        headers: { 'Content-Type': 'application/json' },
      }
    );

    console.log('✅ Payment Intent created successfully:', response.data);
    return response.data; // { clientSecret }
  } catch (error) {
    console.error('❌ Failed to create PaymentIntent:');

    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
      throw new Error(
        error.response.data?.error || 'Stripe API error occurred'
      );
    } else if (error.request) {
      throw new Error('No response received from backend.');
    } else {
      throw new Error(error.message);
    }
  }
};
