import { useSelector } from 'react-redux';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../ProductList';
import { selectTotalAmount, selectTotalQuantity } from '../CartSlice';
import { formatTotal } from '../utils/format';

// Shell for every page except the landing page
function Layout() {
  const totalQuantity = useSelector(selectTotalQuantity);
  const totalAmount = useSelector(selectTotalAmount);

  return (
    <>
      {/* A button, because HashRouter would treat a "#main" link as a route */}
      <button className="skip-link btn" onClick={() => document.getElementById('main').focus()}>
        Skip to content
      </button>
      <Navbar />
      <p className="visually-hidden" role="status">
        Cart: {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}, total{' '}
        {formatTotal(totalAmount)}
      </p>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
