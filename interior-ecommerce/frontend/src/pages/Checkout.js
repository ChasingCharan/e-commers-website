import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { orderAPI } from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Checkout.css';

const STEPS = ['Shipping', 'Payment', 'Review'];

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, fetchCart } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [shipping, setShipping] = useState({ fullName: user?.name || '', street: '', city: '', state: '', zipCode: '', country: 'US', phone: '' });
  const [paymentMethod, setPaymentMethod] = useState('cod');

  const subtotal = cart.items.reduce((t, i) => t + i.price * i.quantity, 0);
  const shippingCost = subtotal > 500 ? 0 : 49.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  const handleShippingSubmit = (e) => { e.preventDefault(); setStep(1); };
  const handlePaymentNext = () => setStep(2);

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const { data } = await orderAPI.create({ shippingAddress: shipping, paymentMethod });
      toast.success('Order placed successfully!');
      await fetchCart();
      navigate(`/orders/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Order failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page" style={{ paddingTop: '70px' }}>
      <div className="container checkout-layout">
        <div className="checkout-main">
          {/* Steps */}
          <div className="checkout-steps">
            {STEPS.map((s, i) => (
              <div key={s} className={`checkout-step ${i <= step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                <div className="checkout-step__num">{i < step ? '✓' : i + 1}</div>
                <span>{s}</span>
                {i < STEPS.length - 1 && <div className="checkout-step__line"></div>}
              </div>
            ))}
          </div>

          {/* Step 0: Shipping */}
          {step === 0 && (
            <div className="checkout-form-section">
              <h2>Shipping Address</h2>
              <form onSubmit={handleShippingSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input className="form-input" required value={shipping.fullName} onChange={e => setShipping({ ...shipping, fullName: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input className="form-input" value={shipping.phone} onChange={e => setShipping({ ...shipping, phone: e.target.value })} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Street Address *</label>
                  <input className="form-input" required value={shipping.street} onChange={e => setShipping({ ...shipping, street: e.target.value })} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">City *</label>
                    <input className="form-input" required value={shipping.city} onChange={e => setShipping({ ...shipping, city: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">State *</label>
                    <input className="form-input" required value={shipping.state} onChange={e => setShipping({ ...shipping, state: e.target.value })} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">ZIP Code *</label>
                    <input className="form-input" required value={shipping.zipCode} onChange={e => setShipping({ ...shipping, zipCode: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Country *</label>
                    <input className="form-input" required value={shipping.country} onChange={e => setShipping({ ...shipping, country: e.target.value })} />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary">Continue to Payment →</button>
              </form>
            </div>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <div className="checkout-form-section">
              <h2>Payment Method</h2>
              <div className="payment-options">
                {[{ value: 'cod', label: 'Cash on Delivery', icon: '💵' }, { value: 'stripe', label: 'Credit / Debit Card', icon: '💳' }].map(opt => (
                  <label key={opt.value} className={`payment-option ${paymentMethod === opt.value ? 'active' : ''}`}>
                    <input type="radio" name="payment" value={opt.value} checked={paymentMethod === opt.value} onChange={() => setPaymentMethod(opt.value)} />
                    <span className="payment-option__icon">{opt.icon}</span>
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
              {paymentMethod === 'stripe' && (
                <p className="payment-note">💡 Stripe integration: Add your Stripe keys and use the <code>@stripe/react-stripe-js</code> library to collect card details securely.</p>
              )}
              <div className="checkout-nav">
                <button className="btn btn-secondary" onClick={() => setStep(0)}>← Back</button>
                <button className="btn btn-primary" onClick={handlePaymentNext}>Review Order →</button>
              </div>
            </div>
          )}

          {/* Step 2: Review */}
          {step === 2 && (
            <div className="checkout-form-section">
              <h2>Review Your Order</h2>
              <div className="checkout-review">
                <div className="checkout-review__section">
                  <h4>Shipping To</h4>
                  <p>{shipping.fullName}<br/>{shipping.street}<br/>{shipping.city}, {shipping.state} {shipping.zipCode}, {shipping.country}</p>
                </div>
                <div className="checkout-review__section">
                  <h4>Payment</h4>
                  <p>{paymentMethod === 'cod' ? 'Cash on Delivery' : 'Credit / Debit Card'}</p>
                </div>
                <div className="checkout-review__items">
                  <h4>Items ({cart.totalItems})</h4>
                  {cart.items.map(item => (
                    <div key={item._id} className="checkout-review__item">
                      <img src={item.product.thumbnail || item.thumbnail} alt="" />
                      <span>{item.product.name || item.name} × {item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="checkout-nav">
                <button className="btn btn-secondary" onClick={() => setStep(1)}>← Back</button>
                <button className="btn btn-terracotta" onClick={handlePlaceOrder} disabled={loading}>
                  {loading ? 'Placing Order...' : `Place Order — $${total.toFixed(2)}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary sidebar */}
        <div className="checkout-sidebar">
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="checkout-sidebar__items">
              {cart.items.map(item => (
                <div key={item._id} className="checkout-sidebar__item">
                  <img src={item.product.thumbnail || item.thumbnail} alt="" />
                  <div>
                    <p>{item.product.name || item.name}</p>
                    <p style={{ color: 'var(--mid-gray)', fontSize: '0.8rem' }}>× {item.quantity}</p>
                  </div>
                  <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                </div>
              ))}
            </div>
            <hr className="cart-summary__divider" />
            <div className="cart-summary__row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="cart-summary__row"><span>Shipping</span><span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span></div>
            <div className="cart-summary__row"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
            <hr className="cart-summary__divider" />
            <div className="cart-summary__row cart-summary__row--total"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
