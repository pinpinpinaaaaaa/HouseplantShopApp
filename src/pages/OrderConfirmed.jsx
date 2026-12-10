import { Link, useLocation } from 'react-router-dom';
import OrderSummary from '../components/OrderSummary';
import usePageTitle from '../utils/usePageTitle';
import './Checkout.css';

function OrderConfirmed() {
  usePageTitle('Order confirmed');
  // Set by Checkout. Missing when the page is opened directly.
  const order = useLocation().state?.order;

  if (!order) {
    return (
      <div className="page empty-state">
        <h1>No recent order</h1>
        <p>You have not placed an order yet.</p>
        <Link className="btn" to="/plants">
          Browse plants
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <section className="panel confirmation">
        <h1>Order confirmed</h1>
        <p>Thank you, {order.name}. Your order number is:</p>
        <p className="order-number">{order.number}</p>
        <OrderSummary items={order.items} total={order.total} />
        <p>Payment method: {order.payment}</p>
        <Link className="btn" to="/plants">
          Continue Shopping
        </Link>
      </section>
    </div>
  );
}

export default OrderConfirmed;
