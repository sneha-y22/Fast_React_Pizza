import LinkButton from '../../ui/LinkButton';
import Button from '../../ui/Button';
import CartItem from './CartItem';
import EmptyCart from './EmptyCart';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, getCart } from './cartSlice';

function Cart() {
  const username = useSelector((state) => state.user.username);
  const cart = useSelector(getCart);
  const dispatch = useDispatch();

  if (!cart.length) return <EmptyCart />;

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

      <h2
        style={{ marginTop: '1.75rem', fontSize: '1.25rem', fontWeight: 600 }}
      >
        Your cart, {username}
      </h2>

      <ul
        style={{
          marginTop: '0.75rem',
          borderBottom: '1px solid #e6e6e6',
          listStyle: 'none',
          padding: 0,
        }}
      >
        {cart.map((item) => (
          <CartItem item={item} key={item.pizzaId} />
        ))}
      </ul>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem' }}>
        <Button to="/order/new" type="primary">
          Order pizzas
        </Button>

        <Button type="secondary" onClick={() => dispatch(clearCart())}>
          Clear cart
        </Button>
      </div>
    </div>
  );
}

export default Cart;
