import { useDispatch, useSelector } from 'react-redux';
import Button from '../../ui/Button';
import DeleteItem from '../cart/DeleteItem';
import UpdateItemQuantity from '../cart/UpdateItemQuantity';
import { formatCurrency } from '../../utils/helpers';
import { addItem, getCurrentQuantityById } from '../cart/cartSlice';

function MenuItem({ pizza }) {
  const dispatch = useDispatch();

  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;

  const currentQuantity = useSelector(getCurrentQuantityById(id));
  const isInCart = currentQuantity > 0;

  function handleAddToCart() {
    const newItem = {
      pizzaId: id,
      name,
      quantity: 1,
      unitPrice,
      totalPrice: unitPrice * 1,
    };
    dispatch(addItem(newItem));
  }

  return (
    <li
      style={{
        display: 'flex',
        gap: '1rem',
        paddingTop: '0.5rem',
        paddingBottom: '0.5rem',
        listStyleType: 'none',
      }}
    >
      <img
        src={imageUrl}
        alt={name}
        style={{
          height: '6rem',
          opacity: soldOut ? 0.7 : 1,
          filter: soldOut ? 'grayscale(100%)' : 'none',
        }}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
          paddingTop: '0.125rem',
        }}
      >
        <p
          style={{
            fontWeight: 500,
          }}
        >
          {name}
        </p>

        <p
          style={{
            fontSize: '0.875rem',
            textTransform: 'capitalize',
            fontStyle: 'italic',
            color: '#6b7280',
          }}
        >
          {ingredients.join(', ')}
        </p>

        <div
          style={{
            marginTop: 'auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {!soldOut ? (
            <p
              style={{
                fontSize: '0.875rem',
              }}
            >
              {formatCurrency(unitPrice)}
            </p>
          ) : (
            <p
              style={{
                fontSize: '0.875rem',
                fontWeight: 500,
                textTransform: 'uppercase',
                color: '#6b7280',
              }}
            >
              Sold out
            </p>
          )}

          {isInCart && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
              }}
            >
              <UpdateItemQuantity
                pizzaId={id}
                currentQuantity={currentQuantity}
              />
              <DeleteItem pizzaId={id} />
            </div>
          )}

          {!soldOut && !isInCart && (
            <Button type="small" onClick={handleAddToCart}>
              Add to cart
            </Button>
          )}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
