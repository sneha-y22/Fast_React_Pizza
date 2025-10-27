import { useFetcher, useLoaderData } from 'react-router-dom';
import { useEffect } from 'react';

import OrderItem from './OrderItem';
import UpdateOrder from './UpdateOrder';

import { getOrder } from '../../services/apiRestaurant';
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from '../../utils/helpers';

function Order() {
  const order = useLoaderData();
  const fetcher = useFetcher();

  useEffect(() => {
    if (!fetcher.data && fetcher.state === 'idle') fetcher.load('/menu');
  }, [fetcher]);

  const {
    id,
    status,
    priority,
    priorityPrice,
    orderPrice,
    estimatedDelivery,
    cart,
  } = order;

  const deliveryIn = calcMinutesLeft(estimatedDelivery);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
        paddingLeft: '1rem',
        paddingRight: '1rem',
        paddingTop: '1.5rem',
        paddingBottom: '1.5rem',
      }}
    >
      {/* Order header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
        }}
      >
        <h2
          style={{
            fontSize: '1.25rem',
            fontWeight: 600,
          }}
        >
          Order #{id} status
        </h2>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {priority && (
            <span
              style={{
                borderRadius: '9999px',
                backgroundColor: '#ef4444',
                padding: '0.25rem 0.75rem',
                fontSize: '0.875rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#fef2f2',
              }}
            >
              Priority
            </span>
          )}
          <span
            style={{
              borderRadius: '9999px',
              backgroundColor: '#22c55e',
              padding: '0.25rem 0.75rem',
              fontSize: '0.875rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#f0fdf4',
            }}
          >
            {status} order
          </span>
        </div>
      </div>

      {/* Delivery info */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          backgroundColor: '#e5e7eb',
          padding: '1.25rem 1.5rem',
        }}
      >
        <p style={{ fontWeight: 500 }}>
          {deliveryIn >= 0
            ? `Only ${calcMinutesLeft(estimatedDelivery)} minutes left 😃`
            : 'Order should have arrived'}
        </p>
        <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>
          (Estimated delivery: {formatDate(estimatedDelivery)})
        </p>
      </div>

      {/* Order items */}
      <ul
        style={{
          borderTop: '1px solid #e5e7eb',
          borderBottom: '1px solid #e5e7eb',
          listStyleType: 'none',
        }}
      >
        {cart.map((item) => (
          <OrderItem
            item={item}
            key={item.pizzaId}
            isLoadingIngredients={fetcher.state === 'loading'}
            ingredients={
              fetcher?.data?.find((el) => el.id === item.pizzaId)
                ?.ingredients ?? []
            }
          />
        ))}
      </ul>

      {/* Order summary */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          backgroundColor: '#e5e7eb',
          padding: '1.25rem 1.5rem',
        }}
      >
        <p style={{ fontSize: '0.875rem', fontWeight: 500, color: '#4b5563' }}>
          Price pizza: {formatCurrency(orderPrice)}
        </p>
        {priority && (
          <p
            style={{ fontSize: '0.875rem', fontWeight: 500, color: '#4b5563' }}
          >
            Price priority: {formatCurrency(priorityPrice)}
          </p>
        )}
        <p style={{ fontWeight: 700 }}>
          To pay on delivery: {formatCurrency(orderPrice + priorityPrice)}
        </p>
      </div>

      {!priority && <UpdateOrder order={order} />}
    </div>
  );
}

export async function loader({ params }) {
  const order = await getOrder(params.orderId);
  return order;
}

export default Order;
