import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container footer__inner">
      <div className="footer__brand">
        <div className="footer__logo">
          <span>LUMIÈRE</span>
          <small>INTERIOR</small>
        </div>
        <p>Curating exceptional furniture and decor for the modern home since 2020. Every piece tells a story.</p>
        <div className="footer__social">
          {['IG', 'PI', 'FB', 'TW'].map(s => <a key={s} href="#!" className="footer__social-icon">{s}</a>)}
        </div>
      </div>

      <div className="footer__col">
        <h4>Shop</h4>
        <ul>
          {['Living Room', 'Bedroom', 'Dining Room', 'Lighting', 'Decor'].map(c => (
            <li key={c}><Link to={`/products?category=${c}`}>{c}</Link></li>
          ))}
        </ul>
      </div>

      <div className="footer__col">
        <h4>Help</h4>
        <ul>
          <li><a href="#!">Shipping & Returns</a></li>
          <li><a href="#!">FAQ</a></li>
          <li><a href="#!">Assembly Guides</a></li>
          <li><a href="#!">Contact Us</a></li>
          <li><a href="#!">Trade Program</a></li>
        </ul>
      </div>

      <div className="footer__col">
        <h4>Newsletter</h4>
        <p>Get inspired. New arrivals and design stories delivered to your inbox.</p>
        <div className="footer__newsletter">
          <input type="email" placeholder="Your email address" className="footer__email" />
          <button className="btn btn-primary btn-sm">Subscribe</button>
        </div>
      </div>
    </div>
    <div className="footer__bottom container">
      <p>&copy; {new Date().getFullYear()} Lumière Interior. All rights reserved.</p>
      <div className="footer__bottom-links">
        <a href="#!">Privacy Policy</a>
        <a href="#!">Terms of Service</a>
      </div>
    </div>
  </footer>
);

export default Footer;
