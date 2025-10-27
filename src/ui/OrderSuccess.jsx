import { Link } from 'react-router-dom';

function OrderSuccess() {
  return (
    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h1 style={{ fontSize: '2rem', color: 'green' }}>
        🎉 Payment Successful!
      </h1>
      <p style={{ marginTop: '1rem' }}>
        Thank you for your order. Your payment has been processed successfully.
      </p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          marginTop: '2rem',
          padding: '0.75rem 1.5rem',
          backgroundColor: '#16a34a',
          color: 'white',
          borderRadius: '0.5rem',
          textDecoration: 'none',
        }}
      >
        Go back to Home
      </Link>
    </div>
  );
}

export default OrderSuccess;
