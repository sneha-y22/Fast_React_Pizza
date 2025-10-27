import { Link } from 'react-router-dom';
import SearchOrder from '../features/order/SearchOrder';
import Username from '../features/user/Username';

function Header() {
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid #d4d4d8',
        backgroundColor: '#cf589aff',
        padding: '1rem 2.5rem',
        textTransform: 'uppercase',
      }}
    >
      <Link
        to="/"
        style={{
          fontWeight: 600,
          letterSpacing: '0.1em',
          textDecoration: 'none',
          color: 'white',
        }}
      >
        Fast React Pizza Co.
      </Link>

      <SearchOrder />
      <Username />
    </header>
  );
}

export default Header;
