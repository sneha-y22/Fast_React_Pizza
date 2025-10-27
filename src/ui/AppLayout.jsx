import Header from './Header';
import Loader from './Loader';
import CartOverview from '../features/cart/CartOverview';
import { Outlet, useNavigation } from 'react-router-dom';

function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateRows: 'auto 1fr auto',
        height: '100vh',
      }}
    >
      {isLoading && <Loader />}

      <Header />

      <div
        style={{
          overflow: 'auto',
        }}
      >
        <main
          style={{
            marginLeft: 'auto',
            marginRight: 'auto',
            maxWidth: '48rem',
          }}
        >
          <Outlet />
        </main>
      </div>

      <CartOverview />
    </div>
  );
}

export default AppLayout;
