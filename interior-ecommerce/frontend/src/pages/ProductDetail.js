import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { productAPI } from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './ProductDetail.css';

const StarRating = ({ rating, interactive = false, onRate }) => {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="star-row">
      {[1,2,3,4,5].map(s => (
        <span key={s} className={`star ${s <= (interactive ? hovered || rating : Math.round(rating)) ? 'star--filled' : ''}`}
          onClick={() => interactive && onRate && onRate(s)}
          onMouseEnter={() => interactive && setHovered(s)}
          onMouseLeave={() => interactive && setHovered(0)}
          style={{ cursor: interactive ? 'pointer' : 'default' }}>★</span>
      ))}
    </div>
  );
};

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetch = async () => {
      try {
        const { data } = await productAPI.getById(id);
        setProduct(data);
        if (data.colors?.length) setSelectedColor(data.colors[0].name);
      } catch { navigate('/products'); }
      finally { setLoading(false); }
    };
    fetch();
  }, [id, navigate]);

  const handleAddToCart = async () => {
    if (!user) { toast.info('Please sign in first'); navigate('/login'); return; }
    const res = await addToCart(product._id, quantity, selectedColor);
    if (res.success) toast.success('Added to cart!');
    else toast.error(res.message);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) { toast.info('Please sign in to leave a review'); return; }
    setSubmittingReview(true);
    try {
      await productAPI.addReview(id, review);
      toast.success('Review submitted!');
      const { data } = await productAPI.getById(id);
      setProduct(data);
      setReview({ rating: 5, comment: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return <div className="loader" style={{ marginTop: '120px' }}><div className="spinner"></div></div>;
  if (!product) return null;

  const allImages = [product.thumbnail, ...(product.images || [])].filter(Boolean);
  const discountPct = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  return (
    <div className="product-detail" style={{ paddingTop: '70px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <a href="/">Home</a><span className="breadcrumb__sep">›</span>
          <a href="/products">Products</a><span className="breadcrumb__sep">›</span>
          <a href={`/products?category=${product.category}`}>{product.category}</a><span className="breadcrumb__sep">›</span>
          <span>{product.name}</span>
        </nav>

        <div className="product-detail__layout">
          {/* Images */}
          <div className="product-detail__images">
            <div className="product-detail__main-img">
              <img src={allImages[selectedImage]} alt={product.name} onError={e => { e.target.src = 'https://via.placeholder.com/600x500?text=No+Image'; }} />
              {discountPct > 0 && <span className="product-card__badge">-{discountPct}%</span>}
            </div>
            {allImages.length > 1 && (
              <div className="product-detail__thumbs">
                {allImages.map((img, i) => (
                  <div key={i} className={`product-detail__thumb ${i === selectedImage ? 'active' : ''}`} onClick={() => setSelectedImage(i)}>
                    <img src={img} alt="" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="product-detail__info">
            <p className="product-card__category">{product.category} {product.subcategory && `/ ${product.subcategory}`}</p>
            <h1 className="product-detail__name">{product.name}</h1>
            <div className="product-detail__rating-row">
              <StarRating rating={product.rating} />
              <span className="product-detail__rating-count">({product.numReviews} reviews)</span>
            </div>

            <div className="product-detail__price-row">
              <span className="product-detail__price">${product.price.toLocaleString()}</span>
              {product.originalPrice && <span className="product-card__price-orig">${product.originalPrice.toLocaleString()}</span>}
              {discountPct > 0 && <span className="product-detail__discount-badge">Save {discountPct}%</span>}
            </div>

            <p className="product-detail__desc">{product.description}</p>

            {/* Colors */}
            {product.colors?.length > 0 && (
              <div className="product-detail__option-group">
                <label className="form-label">Color: <strong>{selectedColor}</strong></label>
                <div className="product-detail__colors">
                  {product.colors.map(c => (
                    <div key={c.name} className={`color-swatch ${selectedColor === c.name ? 'active' : ''}`}
                      style={{ background: c.hex }} title={c.name} onClick={() => setSelectedColor(c.name)} />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="product-detail__option-group">
              <label className="form-label">Quantity</label>
              <div className="quantity-control">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>+</button>
              </div>
              <p className="product-detail__stock">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
            </div>

            {/* Actions */}
            <div className="product-detail__actions">
              <button className="btn btn-primary" onClick={handleAddToCart} disabled={product.stock === 0} style={{ flex: 1 }}>
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>

            {/* Meta */}
            <div className="product-detail__meta">
              {product.brand && <div><span>Brand</span><strong>{product.brand}</strong></div>}
              {product.material && <div><span>Material</span><strong>{product.material}</strong></div>}
              {product.dimensions && <div><span>Dimensions</span><strong>{product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth} {product.dimensions.unit}</strong></div>}
              {product.sku && <div><span>SKU</span><strong>{product.sku}</strong></div>}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="product-detail__tabs">
          <div className="product-detail__tab-nav">
            {['description', 'details', 'reviews'].map(t => (
              <button key={t} className={`tab-btn ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
                {t === 'reviews' ? `Reviews (${product.numReviews})` : t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          <div className="product-detail__tab-content">
            {activeTab === 'description' && <p>{product.description}</p>}
            {activeTab === 'details' && (
              <table className="product-detail__spec-table">
                <tbody>
                  {product.brand && <tr><td>Brand</td><td>{product.brand}</td></tr>}
                  {product.material && <tr><td>Material</td><td>{product.material}</td></tr>}
                  {product.dimensions && <tr><td>Dimensions</td><td>{`${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} ${product.dimensions.unit}`}</td></tr>}
                  {product.sku && <tr><td>SKU</td><td>{product.sku}</td></tr>}
                  <tr><td>In Stock</td><td>{product.stock} units</td></tr>
                </tbody>
              </table>
            )}
            {activeTab === 'reviews' && (
              <div className="reviews-section">
                {product.reviews.length === 0 ? <p>No reviews yet. Be the first!</p> : (
                  <div className="reviews-list">
                    {product.reviews.map(r => (
                      <div key={r._id} className="review-item">
                        <div className="review-header">
                          <div className="review-avatar">{r.name[0]}</div>
                          <div>
                            <strong>{r.name}</strong>
                            <StarRating rating={r.rating} />
                          </div>
                          <span className="review-date">{new Date(r.createdAt).toLocaleDateString()}</span>
                        </div>
                        <p>{r.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
                {user && (
                  <form className="review-form" onSubmit={handleReviewSubmit}>
                    <h4>Write a Review</h4>
                    <div className="form-group">
                      <label className="form-label">Your Rating</label>
                      <StarRating rating={review.rating} interactive onRate={r => setReview(prev => ({ ...prev, rating: r }))} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Comment</label>
                      <textarea className="form-input" rows={4} value={review.comment} onChange={e => setReview(prev => ({ ...prev, comment: e.target.value }))} required placeholder="Share your experience..." />
                    </div>
                    <button className="btn btn-primary" type="submit" disabled={submittingReview}>{submittingReview ? 'Submitting...' : 'Submit Review'}</button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
