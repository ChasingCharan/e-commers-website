import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { orderAPI } from '../api';

const STATUS_STEPS = ['pending', 'processing', 'shipped', 'delivered'];
const STATUS_COLORS = { pending: '#C9A84C', processing: '#6B8CAE', shipped: '#9CAF88', delivered: '#5A9E6A', cancelled: '#C47C5A' };

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getById(id).then(r => setOrder(r.data)).catch(() => navigate('/orders')).finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <div className="loader" style={{ marginTop: '120px' }}><div className="spinner"></div></div>;
  if (!order) return null;

  const stepIndex = STATUS_STEPS.indexOf(order.status);

  return (
    <div style={{ paddingTop: '70px', paddingBottom: '4rem' }}>
      <div className="container">
        <nav className="breadcrumb"><a href="/orders">My Orders</a><span className="breadcrumb__sep">›</span><span>Order #{order._id.slice(-8).toUpperCase()}</span></nav>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '1.5rem 0' }}>
          <h1 style={{ fontSize: '1.5rem' }}>Order #{order._id.slice(-8).toUpperCase()}</h1>
          <span className="order-status-badge" style={{ background: STATUS_COLORS[order.status] + '20', color: STATUS_COLORS[order.status], border: `1px solid ${STATUS_COLORS[order.status]}`, padding: '0.35rem 1rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            {order.status}
          </span>
        </div>

        {/* Progress Bar */}
        {order.status !== 'cancelled' && (
          <div className="order-progress" style={{ background: 'white', border: '1px solid var(--light-gray)', borderRadius: 'var(--radius)', padding: '1.5rem 2rem', marginBottom: '1.5rem', display: 'flex', gap: '0' }}>
            {STATUS_STEPS.map((s, i) => (
              <div key={s} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: i === 0 ? 'flex-start' : i === STATUS_STEPS.length - 1 ? 'flex-end' : 'center', position: 'relative' }}>
                {i > 0 && <div style={{ position: 'absolute', top: '13px', left: '-50%', right: '50%', height: '2px', background: i <= stepIndex ? 'var(--charcoal)' : 'var(--light-gray)' }} />}
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: i <= stepIndex ? 'var(--charcoal)' : 'white', border: `2px solid ${i <= stepIndex ? 'var(--charcoal)' : 'var(--light-gray)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.75rem', fontWeight: '700', zIndex: 1, position: 'relative' }}>
                  {i <= stepIndex ? '✓' : ''}
                </div>
                <span style={{ fontSize: '0.75rem', marginTop: '0.4rem', textTransform: 'capitalize', color: i <= stepIndex ? 'var(--charcoal)' : 'var(--mid-gray)' }}>{s}</span>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem', alignItems: 'start' }}>
          {/* Items */}
          <div>
            <div style={{ background: 'white', border: '1px solid var(--light-gray)', borderRadius: 'var(--radius)', padding: '1.5rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Order Items</h3>
              {order.orderItems.map(item => (
                <div key={item._id} style={{ display: 'flex', gap: '1rem', padding: '1rem 0', borderBottom: '1px solid var(--light-gray)', alignItems: 'center' }}>
                  <img src={item.thumbnail} alt={item.name} style={{ width: '70px', height: '60px', objectFit: 'cover', borderRadius: '4px', background: 'var(--cream)' }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: '600', color: 'var(--charcoal)' }}>{item.name}</p>
                    {item.color && <p style={{ fontSize: '0.8rem', color: 'var(--mid-gray)' }}>Color: {item.color}</p>}
                    <p style={{ fontSize: '0.875rem', color: 'var(--mid-gray)' }}>× {item.quantity}</p>
                  </div>
                  <strong style={{ fontFamily: 'var(--font-display)' }}>${(item.price * item.quantity).toFixed(2)}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="cart-summary">
              <h3>Order Summary</h3>
              <div className="cart-summary__row"><span>Subtotal</span><span>${order.itemsPrice.toFixed(2)}</span></div>
              <div className="cart-summary__row"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'FREE' : `$${order.shippingPrice.toFixed(2)}`}</span></div>
              <div className="cart-summary__row"><span>Tax</span><span>${order.taxPrice.toFixed(2)}</span></div>
              <hr className="cart-summary__divider" />
              <div className="cart-summary__row cart-summary__row--total"><span>Total</span><span>${order.totalPrice.toFixed(2)}</span></div>
            </div>
            <div style={{ background: 'white', border: '1px solid var(--light-gray)', borderRadius: 'var(--radius)', padding: '1.25rem' }}>
              <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--mid-gray)', marginBottom: '0.75rem' }}>Shipping Address</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--charcoal)', lineHeight: '1.7' }}>
                {order.shippingAddress.fullName}<br/>
                {order.shippingAddress.street}<br/>
                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br/>
                {order.shippingAddress.country}
              </p>
            </div>
            <div style={{ background: 'white', border: '1px solid var(--light-gray)', borderRadius: 'var(--radius)', padding: '1.25rem' }}>
              <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--mid-gray)', marginBottom: '0.5rem' }}>Payment</h4>
              <p style={{ fontSize: '0.9rem' }}>{order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card Payment'}</p>
              <p style={{ fontSize: '0.8rem', color: order.isPaid ? 'var(--sage)' : 'var(--terracotta)', marginTop: '0.25rem' }}>
                {order.isPaid ? `✓ Paid on ${new Date(order.paidAt).toLocaleDateString()}` : '⏳ Payment Pending'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
