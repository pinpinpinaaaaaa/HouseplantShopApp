import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import PlantImage from './components/PlantImage';
import plantsArray from './data/plants';
import { formatPrice, formatTotal } from './utils/format';
import './ProductList.css';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // Total number of plants in the cart, shown on the cart icon
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const totalAmount = cartItems.reduce((total, item) => total + item.cost * item.quantity, 0);

  // A plant counts as "added" while it is in the cart, so its button stays disabled
  const isInCart = (plantId) => cartItems.some((item) => item.id === plantId);

  const openPage = (cart) => {
    setShowCart(cart);
    window.scrollTo(0, 0);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div>
      <nav className="navbar" aria-label="Main">
        <button className="navbar-brand" onClick={onHomeClick}>
          <img
            src={`${import.meta.env.BASE_URL}logo.svg`}
            alt=""
            className="navbar-logo"
          />
          <span>
            <span className="navbar-title">Paradise Nursery</span>
            <i className="navbar-tagline">Where Green Meets Serenity</i>
          </span>
        </button>
        <ul className="navbar-links">
          <li>
            <button onClick={onHomeClick}>Home</button>
          </li>
          <li>
            <button aria-current={showCart ? undefined : 'page'} onClick={() => openPage(false)}>
              Plants
            </button>
          </li>
          <li>
            <button
              className="cart-link"
              aria-current={showCart ? 'page' : undefined}
              onClick={() => openPage(true)}
              aria-label={`Cart, ${totalQuantity} ${totalQuantity === 1 ? 'item' : 'items'}`}
            >
              <svg className="cart-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" aria-hidden="true">
                <rect width="156" height="156" fill="none"></rect>
                <circle cx="80" cy="216" r="12"></circle>
                <circle cx="184" cy="216" r="12"></circle>
                <path
                  d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                ></path>
              </svg>
              <span className="cart-count">{totalQuantity}</span>
            </button>
          </li>
        </ul>
      </nav>

      <p className="visually-hidden" role="status">
        Cart: {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}, total{' '}
        {formatTotal(totalAmount)}
      </p>

      {!showCart ? (
        <main className="product-grid">
          <h1 className="page-title">Our Plants</h1>
          {plantsArray.map((category) => (
            <section key={category.category} className="category-section">
              <h2 className="category-title">{category.category}</h2>
              <div className="product-list">
                {category.plants.map((plant) => {
                  const added = isInCart(plant.id);
                  return (
                    <div className="product-card" key={plant.id}>
                      <PlantImage
                        className="product-image"
                        src={plant.image}
                        alt={plant.name}
                        width={280}
                        height={200}
                      />
                      <h3 className="product-title">{plant.name}</h3>
                      <div className="product-description">{plant.description}</div>
                      <div className="product-price">{formatPrice(plant.cost)}</div>
                      <button
                        className={`product-button ${added ? 'added-to-cart' : ''}`}
                        onClick={() => handleAddToCart(plant)}
                        disabled={added}
                        aria-label={added ? `${plant.name} added to cart` : `Add to Cart: ${plant.name}`}
                      >
                        {added ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </main>
      ) : (
        <CartItem onContinueShopping={() => openPage(false)} />
      )}
    </div>
  );
}

export default ProductList;
