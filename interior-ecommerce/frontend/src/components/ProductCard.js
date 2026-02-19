import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const StarRating = ({ rating }) => {
  const filled = Math.round(rating);
  return <span className="stars">{'★'.repeat(filled)}{'☆'.repeat(5 - filled)}</span>;
};

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart, loading } = useCart();
  const { user } = useAuth();

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    if (!user) { toast.info('Please sign in to add items to cart'); navigate('/login'); return; }
    const res = await addToCart(product._id, 1);
    if (res.success) toast.success('Added to cart!');
    else toast.error(res.message);
  };

  const discountPct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : product.discount || 0;

  return (
    <div className="card product-card" onClick={() => navigate(`/products/${product._id}`)}>
      <div className="product-card__image-wrap">
        <img src={product.thumbnail} alt={product.name} loading="lazy" onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }} />
        {discountPct > 0 && <span className="product-card__badge">-{discountPct}%</span>}
        {product.isNewArrival && !discountPct && <span className="product-card__badge product-card__badge--new">New</span>}
        <div className="product-card__actions">
          <button className="btn btn-primary btn-sm" onClick={handleAddToCart} disabled={loading || product.stock === 0}>
            {product.stock === 0 ? 'Out of Stock' : '+ Add to Cart'}
          </button>
          <button className="btn btn-secondary btn-sm" onClick={(e) => { e.stopPropagation(); navigate(`/products/${product._id}`); }}>
            View
          </button>
        </div>
      </div>
      <div className="product-card__info">
        <p className="product-card__category">{product.category}</p>
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__price-row">
          <span className="product-card__price">${product.price.toLocaleString()}</span>
          {product.originalPrice && <span className="product-card__price-orig">${product.originalPrice.toLocaleString()}</span>}
        </div>
        <div className="product-card__rating">
          <StarRating rating={product.rating} />
          <span style={{ color: 'var(--mid-gray)', marginLeft: '4px' }}>({product.numReviews})</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
