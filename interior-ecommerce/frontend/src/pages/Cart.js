import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cart, updateQuantity, removeItem, clearCart } = useCart();
  const navigate = useNavigate();

  if (cart.items.length === 0) {
    return (
      <div className="cart-empty" style={{ paddingTop: '70px' }}>
        <div className="container cart-empty__content">
          <div className="cart-empty__icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet. Start exploring our collection.</p>
          <button className="btn btn-primary" onClick={() => navigate('/products')}>Browse Products</button>
        </div>
      </div>
    );
  }

  const subtotal = cart.totalPrice || cart.items.reduce((t, i) => t + i.price * i.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 49.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="cart-page" style={{ paddingTop: '70px' }}>
      <div className="container">
        <h1 style={{ margin: '2rem 0 1.5rem' }}>Shopping Cart <span style={{ fontSize: '1rem', fontFamily: 'var(--font-body)', color: 'var(--mid-gray)' }}>({cart.totalItems} items)</span></h1>
        <div className="cart-layout">
          <div className="cart-items">
            {cart.items.map(item => (
              <div key={item._id} className="cart-item">
                <div className="cart-item__img" onClick={() => navigate(`/products/${item.product._id || item.product}`)}>
                  <img src={item.product.thumbnail || item.thumbnail} alt={item.product.name || item.name} onError={e => e.target.src='https://via.placeholder.com/120x100?text=No+Image'} />
                </div>
                <div className="cart-item__details">
                  <h4 onClick={() => navigate(`/products/${item.product._id || item.product}`)}>{item.product.name || item.name}</h4>
                  {item.color && <p className="cart-item__color">Color: {item.color}</p>}
                  <div className="cart-item__bottom">
                    <div className="quantity-control">
                      <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                    </div>
                    <button className="cart-item__remove" onClick={() => removeItem(item._id)}>Remove</button>
                  </div>
                </div>
                <div className="cart-item__price">${(item.price * item.quantity).toLocaleString()}</div>
              </div>
            ))}
            <div className="cart-actions">
              <button className="btn btn-secondary btn-sm" onClick={() => navigate('/products')}>← Continue Shopping</button>
              <button className="btn btn-secondary btn-sm" style={{ color: 'var(--terracotta)', borderColor: 'var(--terracotta)' }} onClick={clearCart}>Clear Cart</button>
            </div>
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="cart-summary__row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="cart-summary__row"><span>Shipping</span><span>{shipping === 0 ? <span style={{ color: 'var(--sage)' }}>FREE</span> : `$${shipping.toFixed(2)}`}</span></div>
            <div className="cart-summary__row"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
            {shipping > 0 && <p className="cart-summary__shipping-note">Add ${(500 - subtotal).toFixed(2)} more for free shipping!</p>}
            <hr className="cart-summary__divider" />
            <div className="cart-summary__row cart-summary__row--total"><span>Total</span><span>${total.toFixed(2)}</span></div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1.25rem' }} onClick={() => navigate('/checkout')}>
              Proceed to Checkout →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
