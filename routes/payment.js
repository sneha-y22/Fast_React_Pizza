import express from 'express';
import Stripe from 'stripe';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';

dotenv.config();

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Middleware to parse JSON
router.use(bodyParser.json());

// ✅ Create PaymentIntent for multiple payment methods
router.post('/create-payment-intent', async (req, res) => {
  const { amount, currency = 'inr', customerName, customerAddress } = req.body;

  if (!amount) {
    return res.status(400).json({ error: 'Amount is required' });
  }

  const nameForDescription = customerName || 'Customer';
  const safeAddress =
    typeof customerAddress === 'object'
      ? customerAddress
      : {
          line1: 'No address provided',
          city: 'Unknown',
          state: 'Unknown',
          postal_code: '000000',
        };

  try {
    console.log(
      'Creating PaymentIntent:',
      amount,
      currency,
      nameForDescription
    );

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency,
      automatic_payment_methods: { enabled: true },
      description: `Order payment from ${nameForDescription}`,
      shipping: {
        name: nameForDescription,
        address: safeAddress,
      },
    });

    console.log('✅ PaymentIntent created:', paymentIntent.id);
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error('❌ Stripe Error:', err.message);
    if (err.raw) console.error('💬 Stripe raw details:', err.raw);
    res.status(400).json({ error: err.message });
  }
});

export default router;
