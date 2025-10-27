import LinkButton from '../../ui/LinkButton';

function EmptyCart() {
  return (
    <div
      style={{
        paddingLeft: '1rem',
        paddingRight: '1rem',
        paddingTop: '0.75rem',
        paddingBottom: '0.75rem',
      }}
    >
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>

      <p style={{ marginTop: '1.75rem', fontWeight: 600 }}>
        Your cart is still empty. Start adding some pizzas :)
      </p>
    </div>
  );
}

export default EmptyCart;
