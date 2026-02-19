import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { productAPI } from '../api';
import ProductCard from '../components/ProductCard';
import './Home.css';

const categories = [
  { name: 'Living Room', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600', count: '42 pieces' },
  { name: 'Bedroom', image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600', count: '28 pieces' },
  { name: 'Dining Room', image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600', count: '35 pieces' },
  { name: 'Lighting', image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600', count: '19 pieces' },
  { name: 'Decor', image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=600', count: '54 pieces' },
];

const Home = () => {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProducts = async () => {
      try {
        const [featRes, newRes] = await Promise.all([productAPI.getFeatured(), productAPI.getNewArrivals()]);
        setFeatured(featRes.data.slice(0, 4));
        setNewArrivals(newRes.data.slice(0, 4));
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingFeatured(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg">
          <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600" alt="Interior" />
          <div className="hero__overlay"></div>
        </div>
        <div className="container hero__content">
          <p className="section-tag" style={{ color: 'var(--gold)' }}>Curated for Your Home</p>
          <h1 className="hero__title">Where Design<br/><em>Meets</em> Living</h1>
          <p className="hero__subtitle">Premium furniture and decor, thoughtfully sourced from artisans around the world. Transform your space into a sanctuary.</p>
          <div className="hero__cta">
            <button className="btn btn-primary" onClick={() => navigate('/products')}>Shop Collection</button>
            <button className="btn btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }} onClick={() => navigate('/products?isFeatured=true')}>View Lookbook</button>
          </div>
          <div className="hero__stats">
            {[['1,200+', 'Products'], ['50+', 'Brands'], ['98%', 'Satisfaction'], ['Free', 'Delivery $500+']].map(([num, label]) => (
              <div key={label} className="hero__stat">
                <span className="hero__stat-num">{num}</span>
                <span className="hero__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="page-section container">
        <div className="section-heading">
          <span className="section-tag">Browse by Room</span>
          <h2>Shop by Category</h2>
          <p>Find the perfect pieces for every room in your home</p>
        </div>
        <div className="category-grid">
          {categories.map((cat) => (
            <div key={cat.name} className="category-card" onClick={() => navigate(`/products?category=${cat.name}`)}>
              <img src={cat.image} alt={cat.name} loading="lazy" />
              <div className="category-card__info">
                <h3>{cat.name}</h3>
                <span>{cat.count}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="page-section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div className="section-heading">
            <span className="section-tag">Hand-Picked</span>
            <h2>Featured Pieces</h2>
            <p>Our editors' selection of the finest furniture this season</p>
          </div>
          {loadingFeatured ? <div className="loader"><div className="spinner"></div></div> : (
            <div className="products-grid-4">
              {featured.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/products?isFeatured=true" className="btn btn-secondary">View All Featured</Link>
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="home-banner">
        <div className="home-banner__img">
          <img src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1200" alt="Banner" />
        </div>
        <div className="home-banner__content">
          <span className="section-tag" style={{ color: 'var(--gold)' }}>Limited Time</span>
          <h2>Up to 30% Off<br/>Select Items</h2>
          <p>Shop our seasonal sale and find extraordinary pieces at exceptional prices. Offer ends while stocks last.</p>
          <button className="btn btn-terracotta" onClick={() => navigate('/products')}>Shop the Sale</button>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="page-section container">
        <div className="section-heading">
          <span className="section-tag">Just In</span>
          <h2>New Arrivals</h2>
          <p>The latest additions to our ever-growing collection</p>
        </div>
        <div className="products-grid-4">
          {newArrivals.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <Link to="/products?isNewArrival=true" className="btn btn-primary">See All New Arrivals</Link>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="trust-section">
        <div className="container trust-grid">
          {[
            { icon: '🚚', title: 'Free Delivery', desc: 'On all orders over $500' },
            { icon: '↩️', title: '60-Day Returns', desc: 'Easy, hassle-free returns' },
            { icon: '🔒', title: 'Secure Payment', desc: 'Your data is always safe' },
            { icon: '✦', title: 'Premium Quality', desc: 'Curated from top artisans' },
          ].map(t => (
            <div key={t.title} className="trust-item">
              <span className="trust-item__icon">{t.icon}</span>
              <div>
                <h4>{t.title}</h4>
                <p>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
