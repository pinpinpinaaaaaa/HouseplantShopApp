import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useSearchParams } from 'react-router-dom';
import { addItem, selectCartItems, selectTotalQuantity } from './CartSlice';
import { selectWishlistIds } from './WishlistSlice';
import PlantCard from './components/PlantCard';
import plantsArray, { allPlants } from './data/plants';
import useTheme from './utils/useTheme';
import usePageTitle from './utils/usePageTitle';
import './ProductList.css';

// Navbar shown on every page except the landing page
export function Navbar() {
  const totalQuantity = useSelector(selectTotalQuantity);
  const wishlistCount = useSelector(selectWishlistIds).length;
  const [theme, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && menuOpen) {
      closeMenu();
      menuButtonRef.current.focus();
    }
  };

  return (
    <nav className="navbar" aria-label="Main" onKeyDown={handleKeyDown}>
      <Link to="/" className="navbar-brand">
        <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" className="navbar-logo" />
        <span>
          <span className="navbar-title">Paradise Nursery</span>
          <i className="navbar-tagline">Where Green Meets Serenity</i>
        </span>
      </Link>
      <ul id="menu" className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        <li>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/plants" onClick={closeMenu}>Plants</NavLink>
        </li>
        <li>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        </li>
        <li>
          <NavLink to="/wishlist" onClick={closeMenu}>
            Wishlist ({wishlistCount})
          </NavLink>
        </li>
        <li>
          <button
            className="nav-button"
            aria-label="Dark mode"
            aria-pressed={theme === 'dark'}
            onClick={toggleTheme}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {theme === 'dark' ? (
                <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
              ) : (
                <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
              )}
            </svg>
          </button>
        </li>
      </ul>
      <NavLink
        to="/cart"
        className="cart-link"
        onClick={closeMenu}
        aria-label={`Cart, ${totalQuantity} ${totalQuantity === 1 ? 'item' : 'items'}`}
      >
        <svg className="cart-icon" viewBox="0 0 256 256" aria-hidden="true">
          <circle cx="80" cy="216" r="12"></circle>
          <circle cx="184" cy="216" r="12"></circle>
          <path
            d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>
        </svg>
        <span className="cart-count">{totalQuantity}</span>
      </NavLink>
      <button
        ref={menuButtonRef}
        className="nav-button menu-button"
        aria-label="Menu"
        aria-expanded={menuOpen}
        aria-controls="menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={menuOpen ? 'M5 5l14 14M19 5 5 19' : 'M3 6h18M3 12h18M3 18h18'} />
        </svg>
      </button>
    </nav>
  );
}

const SORTS = {
  'price-asc': { label: 'Price: low to high', compare: (a, b) => a.cost - b.cost },
  'price-desc': { label: 'Price: high to low', compare: (a, b) => b.cost - a.cost },
  name: { label: 'Name: A to Z', compare: (a, b) => a.name.localeCompare(b.name) },
};

const shortName = (category) => category.replace(' Plants', '');

function ProductList() {
  usePageTitle('Plants');
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const searchRef = useRef(null);

  // Filters live in the URL, so Back and shared links keep them
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const category = searchParams.get('category') ?? '';
  const sort = searchParams.get('sort') ?? '';

  const setFilter = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    setSearchParams(params, { replace: true });
  };

  // The search box is uncontrolled so typing never lags behind the URL.
  // Refill it when the URL changes some other way (Clear filters, navbar link).
  useEffect(() => {
    if (document.activeElement !== searchRef.current) searchRef.current.value = query;
  }, [query]);

  // A plant counts as "added" while it is in the cart, so its button stays disabled
  const isInCart = (plantId) => cartItems.some((item) => item.id === plantId);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const matches = allPlants.filter(
    (plant) =>
      plant.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (!category || shortName(plant.category) === category)
  );

  // Sorted: one list. Not sorted: one section per category.
  const sections = SORTS[sort]
    ? [{ title: SORTS[sort].label, plants: [...matches].sort(SORTS[sort].compare) }]
    : plantsArray.map(({ category: title }) => ({
        title,
        plants: matches.filter((plant) => plant.category === title),
      }));

  return (
    <div className="page">
      <h1 className="page-title">Our Plants</h1>

      <div className="filters" role="search">
        <div className="filter-fields">
          <label className="field">
            <span>Search</span>
            <input
              ref={searchRef}
              type="search"
              placeholder="Plant name"
              defaultValue={query}
              onChange={(e) => setFilter('q', e.target.value)}
            />
          </label>
          <label className="field">
            <span>Sort by</span>
            <select value={SORTS[sort] ? sort : ''} onChange={(e) => setFilter('sort', e.target.value)}>
              <option value="">Category</option>
              {Object.entries(SORTS).map(([value, { label }]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="chips" role="group" aria-label="Filter by category">
          <button className="chip" aria-pressed={!category} onClick={() => setFilter('category', '')}>
            All
          </button>
          {plantsArray.map(({ category: title }) => (
            <button
              key={title}
              className="chip"
              aria-pressed={category === shortName(title)}
              onClick={() => setFilter('category', shortName(title))}
            >
              {shortName(title)}
            </button>
          ))}
        </div>
        <p className="result-count" role="status">
          {matches.length === 1 ? '1 plant' : `${matches.length} plants`}
        </p>
      </div>

      {matches.length === 0 && (
        <div className="empty-state">
          <h2>No plants found</h2>
          <p>Try another name or category.</p>
          <button className="btn" onClick={() => setSearchParams({}, { replace: true })}>
            Clear filters
          </button>
        </div>
      )}

      {sections
        .filter(({ plants }) => plants.length > 0)
        .map(({ title, plants }) => (
          <section key={title} className="category-section">
            <h2 className="category-title">{title}</h2>
            <div className="product-list">
              {plants.map((plant) => (
                <PlantCard
                  key={plant.id}
                  plant={plant}
                  added={isInCart(plant.id)}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </section>
        ))}
    </div>
  );
}

export default ProductList;
