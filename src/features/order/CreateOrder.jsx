import { useState, useEffect } from 'react';
import { Form, useNavigation } from 'react-router-dom';
import { createPaymentIntent } from '../../services/apiPayment';
import Button from '../../ui/Button';
import EmptyCart from '../cart/EmptyCart';
import { useDispatch, useSelector } from 'react-redux';
import { getCart, getTotalCartPrice } from '../cart/cartSlice';
import { fetchAddress } from '../user/userSlice';
import { formatCurrency } from '../../utils/helpers';
import {
  Elements,
  useStripe,
  useElements,
  PaymentElement,
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

// ---------------------
// Safe stripe key resolution (no import.meta usage)
// ---------------------
const getStripeKey = () => {
  // 1) Prefer process.env (works in Jest and many environments)
  if (
    typeof process !== 'undefined' &&
    process.env &&
    process.env.VITE_STRIPE_PUBLIC_KEY
  ) {
    return process.env.VITE_STRIPE_PUBLIC_KEY;
  }

  // 2) Optional browser shim (if you put env on window.__env at runtime)
  if (
    typeof window !== 'undefined' &&
    window.__env &&
    window.__env.VITE_STRIPE_PUBLIC_KEY
  ) {
    return window.__env.VITE_STRIPE_PUBLIC_KEY;
  }

  // 3) Fallback: empty string (loadStripe will still return a Promise but won't initialize a real client)
  return '';
};

const stripePromise = loadStripe(getStripeKey());

const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str
  );

// --- Inner form component that uses PaymentElement ---
function CreateOrderForm({ clientSecret, totalPrice }) {
  const stripe = useStripe();
  const elements = useElements();
  const cart = useSelector(getCart);
  const {
    username,
    status: addressStatus,
    position,
    address,
  } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';
  const [withPriority, setWithPriority] = useState(false);

  const priorityPrice = withPriority ? totalPrice * 0.2 : 0;
  const finalPrice = totalPrice + priorityPrice;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!stripe || !elements) return;

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/order/success`,
          payment_method_data: {
            billing_details: {
              name: username || 'Customer',
              address: {
                line1: address || 'No address provided',
              },
            },
          },
        },
      });

      if (error) {
        console.error('❌ Stripe confirmPayment error:', error);
        alert('Payment failed: ' + error.message);
        return;
      }
    } catch (err) {
      console.error('❌ Unexpected error during payment:', err);
      alert('Something went wrong during payment.');
    }
  }

  if (!cart.length) return <EmptyCart />;

  return (
    <div style={{ padding: '1.5rem' }}>
      <h2
        style={{ marginBottom: '2rem', fontSize: '1.125rem', fontWeight: 600 }}
      >
        Ready to order? Let's go!
      </h2>

      <Form method="POST" onSubmit={handleSubmit}>
        {/* Customer Name */}
        <div
          style={{ marginBottom: '1.25rem', display: 'flex', gap: '0.5rem' }}
        >
          <label style={{ minWidth: '10rem' }}>First Name</label>
          <input
            type="text"
            name="customer"
            defaultValue={username}
            required
            style={{
              flexGrow: 1,
              padding: '0.5rem 0.75rem',
              border: '1px solid #e6e6e6',
              borderRadius: '0.375rem',
            }}
          />
        </div>

        {/* Phone */}
        <div
          style={{ marginBottom: '1.25rem', display: 'flex', gap: '0.5rem' }}
        >
          <label style={{ minWidth: '10rem' }}>Phone number</label>
          <input
            type="tel"
            name="phone"
            required
            style={{
              flexGrow: 1,
              padding: '0.5rem 0.75rem',
              border: '1px solid #e6e6e6',
              borderRadius: '0.375rem',
            }}
          />
        </div>

        {/* Address */}
        <div
          style={{ marginBottom: '1.25rem', display: 'flex', gap: '0.5rem' }}
        >
          <label style={{ minWidth: '10rem' }}>Address</label>
          <input
            type="text"
            name="address"
            defaultValue={address}
            required
            style={{
              flexGrow: 1,
              padding: '0.5rem 0.75rem',
              border: '1px solid #e6e6e6',
              borderRadius: '0.375rem',
            }}
          />
          <Button
            type="small"
            disabled={addressStatus === 'loading'}
            onClick={(e) => {
              e.preventDefault();
              dispatch(fetchAddress());
            }}
          >
            Get position
          </Button>
        </div>

        {/* Priority */}
        <div style={{ marginBottom: '2rem' }}>
          <input
            type="checkbox"
            id="priority"
            checked={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority" style={{ marginLeft: '0.5rem' }}>
            Want to give your order priority?
          </label>
        </div>

        {/* Payment Section */}
        <div
          style={{
            marginBottom: '1.5rem',
            border: '1px solid #ddd',
            padding: '1rem',
            borderRadius: '0.375rem',
          }}
        >
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>
            Payment Options
          </label>
          <PaymentElement />
        </div>

        {/* Hidden Fields */}
        <input type="hidden" name="cart" value={JSON.stringify(cart)} />
        <input
          type="hidden"
          name="position"
          value={
            position.latitude && position.longitude
              ? `${position.latitude},${position.longitude}`
              : ''
          }
        />

        {/* Submit */}
        <Button disabled={!stripe || !elements || isSubmitting}>
          {isSubmitting
            ? 'Placing order…'
            : `Pay now: ${formatCurrency(finalPrice)}`}
        </Button>
      </Form>
    </div>
  );
}

// --- Main component that fetches clientSecret ---
function CreateOrder() {
  const [clientSecret, setClientSecret] = useState(null);
  const [loadingPayment, setLoadingPayment] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const cart = useSelector(getCart);
  const totalCartPrice = useSelector(getTotalCartPrice);
  const { username, address } = useSelector((state) => state.user);

  useEffect(() => {
    async function initPayment() {
      if (!totalCartPrice) return;
      try {
        setLoadingPayment(true);
        const safeAddress = address
          ? {
              line1: address,
              city: 'Bhiwadi',
              state: 'RJ',
              postal_code: '301019',
            }
          : {
              line1: 'No address provided',
              city: 'Unknown',
              state: 'Unknown',
              postal_code: '000000',
            };

        const { clientSecret } = await createPaymentIntent({
          amount: totalCartPrice,
          currency: 'inr',
          customerName: username || 'Customer',
          customerAddress: safeAddress,
        });

        setClientSecret(clientSecret);
      } catch (err) {
        console.error('❌ Payment init error:', err);
        setErrorMsg(
          'Failed to initialize payment. Please refresh and try again.'
        );
      } finally {
        setLoadingPayment(false);
      }
    }
    initPayment();
  }, [totalCartPrice, username, address]);

  if (!cart.length) return <EmptyCart />;
  if (loadingPayment) return <p>Loading payment options…</p>;
  if (errorMsg) return <p style={{ color: 'red' }}>{errorMsg}</p>;
  if (!clientSecret) return <p>Failed to load payment options</p>;

  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <CreateOrderForm
        clientSecret={clientSecret}
        totalPrice={totalCartPrice}
      />
    </Elements>
  );
}

export default CreateOrder;

// --- Optional action export for react-router ---
export const action = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  console.log('Order form submitted via action:', data);
  return null;
};
