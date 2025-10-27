import { useLoaderData } from 'react-router-dom';
import { getMenu } from '../../services/apiRestaurant';
import MenuItem from './MenuItem';

function Menu() {
  const menu = useLoaderData();

  return (
    <ul
      style={{
        paddingLeft: '0.5rem',
        paddingRight: '0.5rem',
        borderTop: '1px solid #e7e5e4',
      }}
    >
      {menu.map((pizza, index) => (
        <li
          key={pizza.id}
          style={{
            borderTop: index === 0 ? 'none' : '1px solid #e7e5e4',
            listStyleType: 'none',
          }}
        >
          <MenuItem pizza={pizza} />
        </li>
      ))}
    </ul>
  );
}

export async function loader() {
  const menu = await getMenu();
  return menu;
}

export default Menu;
