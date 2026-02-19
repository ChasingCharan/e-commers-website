import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); setUserDropdown(false); }, [location]);

  const handleLogout = () => { logout(); navigate('/'); };

  const categories = ['Living Room', 'Bedroom', 'Dining Room', 'Lighting', 'Decor'];

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <button className="navbar__hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span></span><span></span><span></span>
        </button>

        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-text">LUMIÈRE</span>
          <span className="navbar__logo-sub">INTERIOR</span>
        </Link>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          <li><Link to="/" className="navbar__link">Home</Link></li>
          <li className="navbar__dropdown-parent">
            <Link to="/products" className="navbar__link">Shop</Link>
            <ul className="navbar__megamenu">
              {categories.map(c => (
                <li key={c}><Link to={`/products?category=${c}`} className="navbar__megamenu-link">{c}</Link></li>
              ))}
              <li><Link to="/products?isNewArrival=true" className="navbar__megamenu-link navbar__megamenu-link--accent">New Arrivals ✦</Link></li>
            </ul>
          </li>
          <li><Link to="/products?isFeatured=true" className="navbar__link">Featured</Link></li>
        </ul>

        <div className="navbar__actions">
          <Link to="/cart" className="navbar__icon-btn" aria-label="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {cart.totalItems > 0 && <span className="badge badge-dark navbar__cart-badge">{cart.totalItems}</span>}
          </Link>

          {user ? (
            <div className="navbar__user" onClick={() => setUserDropdown(!userDropdown)}>
              <div className="navbar__avatar">{user.name[0].toUpperCase()}</div>
              {userDropdown && (
                <ul className="navbar__user-menu">
                  <li className="navbar__user-name">{user.name}</li>
                  <li><Link to="/profile">My Profile</Link></li>
                  <li><Link to="/orders">My Orders</Link></li>
                  {user.role === 'admin' && <li><Link to="/admin">Admin Dashboard</Link></li>}
                  <li className="navbar__logout" onClick={handleLogout}>Logout</li>
                </ul>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
