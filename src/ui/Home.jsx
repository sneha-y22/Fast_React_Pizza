import { useSelector } from 'react-redux';
import CreateUser from '../features/user/CreateUser';
import Button from './Button';

function Home() {
  const username = useSelector((state) => state.user.username);

  return (
    <div
      style={{
        margin: '3.125rem auto',
        padding: '3.125rem',
        textAlign: 'center',
      }}
    >
      <h1
        style={{
          marginBottom: '1rem',
          fontSize: window.innerWidth >= 768 ? '1.875rem' : '1.35rem',
          fontWeight: 600,
          lineHeight: 1.4,
        }}
      >
        The best pizza.
        <br />
        <br />
        <span style={{ color: '#db2777' }}>
          Straight out of the oven, straight to you.
        </span>
      </h1>

      {username === '' ? (
        <CreateUser />
      ) : (
        <Button to="/menu" type="primary">
          Continue ordering, {username}
        </Button>
      )}
    </div>
  );
}

export default Home;
