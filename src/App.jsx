import { Route, Routes, useNavigate } from 'react-router-dom';
import AboutUs from './AboutUs';
import CartItem from './CartItem';
import ProductList from './ProductList';
import Layout from './components/Layout';
import RouteEffects from './components/RouteEffects';
import Toaster from './components/Toaster';
import Checkout from './pages/Checkout';
import NotFound from './pages/NotFound';
import OrderConfirmed from './pages/OrderConfirmed';
import PlantDetail from './pages/PlantDetail';
import Wishlist from './pages/Wishlist';
import usePageTitle from './utils/usePageTitle';
import './App.css';

function LandingPage() {
  usePageTitle();
  const navigate = useNavigate();

  const handleGetStartedClick = () => {
    navigate('/plants');
  };

  return (
    <main className="landing-page" tabIndex={-1}>
      <div className="background-image"></div>
      <div className="content">
        <div className="landing_content">
          <h1>Welcome To Paradise Nursery</h1>
          <div className="divider"></div>
          <p>Where Green Meets Serenity</p>
          <button className="get-started-button" onClick={handleGetStartedClick}>
            Get Started
          </button>
        </div>
        <div className="aboutus_container">
          <AboutUs />
        </div>
      </div>
    </main>
  );
}

function AboutPage() {
  usePageTitle('About Us');

  return (
    <div className="page about-page">
      <AboutUs heading="h1" />
    </div>
  );
}

function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<Layout />}>
          <Route path="/about" element={<AboutPage />} />
          <Route path="/plants" element={<ProductList />} />
          <Route path="/plants/:id" element={<PlantDetail />} />
          <Route path="/cart" element={<CartItem />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmed" element={<OrderConfirmed />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <Toaster />
    </>
  );
}

export default App;
