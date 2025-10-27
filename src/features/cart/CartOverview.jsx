import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getTotalCartPrice, getTotalCartQuantity } from './cartSlice';
import { formatCurrency } from '../../utils/helpers';

function CartOverview() {
  const totalCartQuantity = useSelector(getTotalCartQuantity);
  const totalCartPrice = useSelector(getTotalCartPrice);

  if (!totalCartQuantity) return null;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#27272a',
        paddingLeft: '1rem',
        paddingRight: '1rem',
        paddingTop: '1rem',
        paddingBottom: '1rem',
        fontSize: '0.875rem',
        textTransform: 'uppercase',
        color: '#e6e6e6',
      }}
    >
      <p
        style={{
          display: 'inline-flex',
          gap: '1rem',
          fontWeight: 600,
          color: '#d1d5db',
          margin: 0,
        }}
      >
        <span>{totalCartQuantity} pizzas</span>
        <span>{formatCurrency(totalCartPrice)}</span>
      </p>

      <Link to="/cart" style={{ color: 'inherit', textDecoration: 'none' }}>
        Open cart &rarr;
      </Link>
    </div>
  );
}

export default CartOverview;
