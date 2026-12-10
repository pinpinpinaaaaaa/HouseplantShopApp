import { useDispatch, useSelector } from 'react-redux';
import { addToWishlist, removeFromWishlist, selectWishlistIds } from '../WishlistSlice';

function WishlistButton({ plant }) {
  const dispatch = useDispatch();
  const saved = useSelector(selectWishlistIds).includes(plant.id);

  return (
    <button
      className="wishlist-button"
      aria-pressed={saved}
      aria-label={`Wishlist: ${plant.name}`}
      onClick={() => dispatch(saved ? removeFromWishlist(plant.id) : addToWishlist(plant.id))}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20.5 4.2 12.9a4.9 4.9 0 0 1 0-7 5 5 0 0 1 7 0l.8.8.8-.8a5 5 0 0 1 7 0 4.9 4.9 0 0 1 0 7Z" />
      </svg>
    </button>
  );
}

export default WishlistButton;
