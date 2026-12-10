import { Link } from 'react-router-dom';
import PlantImage from './PlantImage';
import WishlistButton from './WishlistButton';
import { formatPrice } from '../utils/format';

function PlantCard({ plant, added, onAddToCart, heading: Heading = 'h3' }) {
  const plantUrl = `/plants/${plant.id}`;

  return (
    <article className="product-card">
      <WishlistButton plant={plant} />
      {/* Mouse shortcut. Keyboard and screen reader users get the name link below. */}
      <Link className="product-photo" to={plantUrl} tabIndex={-1} aria-hidden="true">
        <PlantImage
          className="product-image"
          src={plant.image}
          alt={plant.name}
          width={280}
          height={200}
        />
      </Link>
      <Heading className="product-title">
        <Link to={plantUrl}>{plant.name}</Link>
      </Heading>
      <p className="product-description">{plant.description}</p>
      <div className="product-price">{formatPrice(plant.cost)}</div>
      <button
        className="btn product-button"
        onClick={() => onAddToCart(plant)}
        disabled={added}
        aria-label={added ? `${plant.name} added to cart` : `Add to Cart: ${plant.name}`}
      >
        {added ? 'Added to Cart' : 'Add to Cart'}
      </button>
    </article>
  );
}

export default PlantCard;
