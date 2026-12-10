import { Link } from 'react-router-dom';
import usePageTitle from '../utils/usePageTitle';

function NotFound() {
  usePageTitle('Page not found');

  return (
    <div className="page empty-state">
      <h1>Page not found</h1>
      <p>This page does not exist, or the plant is no longer in the shop.</p>
      <Link className="btn" to="/plants">
        Browse plants
      </Link>
    </div>
  );
}

export default NotFound;
