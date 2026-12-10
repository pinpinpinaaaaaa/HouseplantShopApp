import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useSearchParams } from 'react-router-dom';
import { addItem, selectCartItems, selectTotalQuantity } from './CartSlice';
import { selectWishlistIds } from './WishlistSlice';
import PlantCard from './components/PlantCard';
import plantsArray, { allPlants } from './data/plants';
import usePageTitle from './utils/usePageTitle';
import './ProductList.css';

// Navbar shown on every page except the landing page
export function Navbar() {
  const totalQuantity = useSelector(selectTotalQuantity);
  const wishlistCount = useSelector(selectWishlistIds).length;

  return (
    <nav className="navbar" aria-label="Main">
      <Link to="/" className="navbar-brand">
        <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" className="navbar-logo" />
        <span>
          <span className="navbar-title">Paradise Nursery</span>
          <i className="navbar-tagline">Where Green Meets Serenity</i>
        </span>
      </Link>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" end>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/plants">Plants</NavLink>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
        <li>
          <NavLink to="/wishlist">Wishlist ({wishlistCount})</NavLink>
        </li>
      </ul>
      <NavLink
        to="/cart"
        className="cart-link"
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
