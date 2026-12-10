import { formatTotal } from '../utils/format';

function OrderSummary({ items, total }) {
  return (
    <div className="order-summary">
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <span>
              {item.name} × {item.quantity}
            </span>
            <span>{formatTotal(item.cost * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="order-total">
        <span>Total</span>
        <span>{formatTotal(total)}</span>
      </p>
    </div>
  );
}

export default OrderSummary;
