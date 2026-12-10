import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { addItem, selectCartItems } from '../CartSlice';
import { selectWishlistIds } from '../WishlistSlice';
import PlantCard from '../components/PlantCard';
import { findPlantById } from '../data/plants';
import usePageTitle from '../utils/usePageTitle';

function Wishlist() {
  usePageTitle('Wishlist');
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const plants = useSelector(selectWishlistIds).map(findPlantById);

  return (
    <div className="page">
      <h1 className="page-title">Your Wishlist</h1>
      {plants.length === 0 ? (
        <div className="empty-state">
          <p>Nothing saved yet. Tap the heart on a plant to keep it here.</p>
          <Link className="btn" to="/plants">
            Browse plants
          </Link>
        </div>
      ) : (
        <div className="product-list">
          {plants.map((plant) => (
            <PlantCard
              key={plant.id}
              plant={plant}
              heading="h2"
              added={cartItems.some((item) => item.id === plant.id)}
              onAddToCart={() => dispatch(addItem(plant))}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
