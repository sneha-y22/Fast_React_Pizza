import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { Provider } from 'react-redux';
import store from './store';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { createPaymentIntent } from './services/apiPayment';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

function AppWrapper() {
  const [clientSecret, setClientSecret] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClientSecret = async () => {
      try {
        const { clientSecret } = await createPaymentIntent({
          amount: 5000, // 💰 replace later with cart total
          currency: 'inr',
          customerName: 'Sneha Yadav',
          customerAddress: {
            line1: 'Bhiwadi',
            city: 'Bhiwadi',
            state: 'RJ',
            postal_code: '301019',
          },
        });
        setClientSecret(clientSecret);
      } catch (err) {
        console.error('❌ Failed to fetch clientSecret:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchClientSecret();
  }, []);

  if (loading) return <p>Loading payment options…</p>;
  if (!clientSecret) return <p>Failed to load payment. Refresh the page.</p>;

  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      {/* 👇 Pass clientSecret as prop to App */}
      <App clientSecret={clientSecret} />
    </Elements>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <AppWrapper />
    </Provider>
  </React.StrictMode>
);
