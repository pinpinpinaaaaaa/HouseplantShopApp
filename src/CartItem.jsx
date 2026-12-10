import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  removeItem,
  updateQuantity,
  selectCartItems,
  selectTotalAmount,
  selectTotalQuantity,
} from './CartSlice';
import PlantImage from './components/PlantImage';
import usePageTitle from './utils/usePageTitle';
import { formatPrice, formatTotal } from './utils/format';
import './CartItem.css';

const CartItem = () => {
  usePageTitle('Shopping Cart');
  const cart = useSelector(selectCartItems);
  const totalPlants = useSelector(selectTotalQuantity);
  const totalAmount = useSelector(selectTotalAmount);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Total cost for one plant type (unit price x quantity)
  const calculateTotalCost = (item) => item.cost * item.quantity;

  const handleContinueShopping = () => {
    navigate('/plants');
  };

  const handleCheckoutShopping = () => {
    navigate('/checkout');
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.id));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.id));
  };

  return (
    <div className="cart-container">
      <h1 className="cart-heading">Shopping Cart</h1>
      <div className="cart-summary">
        <div className="cart-summary-box">
          <span className="cart-summary-label">Total Plants</span>
          <span className="cart-summary-value">{totalPlants}</span>
        </div>
        <div className="cart-summary-box">
          <span className="cart-summary-label">Total Cart Amount</span>
          <span className="cart-summary-value">{formatTotal(totalAmount)}</span>
        </div>
      </div>

      {cart.length === 0 ? (
        <p className="cart-empty">Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <PlantImage
                className="cart-item-image"
                src={item.image}
                alt={item.name}
                width={140}
                height={140}
              />
              <div className="cart-item-details">
                <h2 className="cart-item-name">{item.name}</h2>
                <div className="cart-item-cost">Unit price: {formatPrice(item.cost)}</div>
                <div className="cart-item-quantity">
                  <button
                    className="cart-item-button cart-item-button-dec"
                    onClick={() => handleDecrement(item)}
                    aria-label={`Decrease ${item.name} quantity`}
                  >
                    -
                  </button>
                  <span className="cart-item-quantity-value">{item.quantity}</span>
                  <button
                    className="cart-item-button cart-item-button-inc"
                    onClick={() => handleIncrement(item)}
                    aria-label={`Increase ${item.name} quantity`}
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-total">Total: {formatTotal(calculateTotalCost(item))}</div>
                <button
                  className="cart-item-delete"
                  onClick={() => handleRemove(item)}
                  aria-label={`Delete ${item.name}`}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="continue_shopping_btn">
        <button className="get-started-button" onClick={handleContinueShopping}>
          Continue Shopping
        </button>
        <button
          className="get-started-button1"
          onClick={handleCheckoutShopping}
          disabled={cart.length === 0}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;
