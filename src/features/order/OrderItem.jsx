import { formatCurrency } from '../../utils/helpers';

function OrderItem({ item, isLoadingIngredients, ingredients }) {
  const { quantity, name, totalPrice } = item;

  return (
    <li
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.25rem',
        paddingTop: '0.75rem',
        paddingBottom: '0.75rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          fontSize: '0.875rem',
        }}
      >
        <p>
          <span style={{ fontWeight: 700 }}>{quantity}×</span> {name}
        </p>
        <p style={{ fontWeight: 700 }}>{formatCurrency(totalPrice)}</p>
      </div>

      <p
        style={{
          fontSize: '0.875rem',
          textTransform: 'capitalize',
          fontStyle: 'italic',
          color: '#6b7280',
        }}
      >
        {isLoadingIngredients ? 'Loading...' : ingredients.join(', ')}
      </p>
    </li>
  );
}

export default OrderItem;
