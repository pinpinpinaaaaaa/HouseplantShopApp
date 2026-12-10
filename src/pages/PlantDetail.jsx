import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { addItem, selectCartItems } from '../CartSlice';
import PlantImage from '../components/PlantImage';
import WishlistButton from '../components/WishlistButton';
import { findPlantById } from '../data/plants';
import { formatPrice } from '../utils/format';
import usePageTitle from '../utils/usePageTitle';
import NotFound from './NotFound';
import './PlantDetail.css';

function PlantInfo({ plant }) {
  usePageTitle(plant.name);
  const dispatch = useDispatch();
  const added = useSelector(selectCartItems).some((item) => item.id === plant.id);
  const { light, water, difficulty, petFriendly } = plant.care;

  const careGuide = [
    ['Light', light],
    ['Water', water],
    ['Difficulty', difficulty],
    ['Pet-friendly', petFriendly],
  ];

  return (
    <div className="page">
      <Link className="text-link" to="/plants">
        ← All plants
      </Link>
      <article className="plant-detail">
        <div className="plant-detail-photo">
          <PlantImage src={plant.image} alt={plant.name} width={640} height={480} large />
          <WishlistButton plant={plant} />
        </div>
        <div>
          <p className="plant-detail-category">{plant.category}</p>
          <h1>{plant.name}</h1>
          <p className="product-price">{formatPrice(plant.cost)}</p>
          <p>{plant.description}</p>

          <h2>Care guide</h2>
          <dl className="care-list">
            {careGuide.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="care-note">
            General guidance for cats and dogs. Ask your vet if a pet may chew on your plants.
          </p>

          <div className="plant-detail-actions">
            <button className="btn" disabled={added} onClick={() => dispatch(addItem(plant))}>
              {added ? 'Added to Cart' : 'Add to Cart'}
            </button>
            {added && (
              <Link className="text-link" to="/cart">
                View cart
              </Link>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

function PlantDetail() {
  const { id } = useParams();
  const plant = findPlantById(id);

  return plant ? <PlantInfo plant={plant} /> : <NotFound />;
}

export default PlantDetail;
