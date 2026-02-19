import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderAPI } from '../api';
import './Orders.css';

const STATUS_COLORS = { pending: '#C9A84C', processing: '#6B8CAE', shipped: '#9CAF88', delivered: '#5A9E6A', cancelled: '#C47C5A' };

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    orderAPI.getMy().then(r => setOrders(r.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loader" style={{ marginTop: '120px' }}><div className="spinner"></div></div>;

  return (
    <div style={{ paddingTop: '70px', paddingBottom: '4rem' }}>
      <div className="container">
        <h1 style={{ margin: '2rem 0 1.5rem' }}>My Orders</h1>
        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <h3>No orders yet</h3>
            <p style={{ marginBottom: '1.5rem' }}>Start shopping to see your orders here.</p>
            <button className="btn btn-primary" onClick={() => navigate('/products')}>Browse Products</button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order._id} className="order-card" onClick={() => navigate(`/orders/${order._id}`)}>
                <div className="order-card__header">
                  <div>
                    <p className="order-card__id">Order #{order._id.slice(-8).toUpperCase()}</p>
                    <p className="order-card__date">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="order-status-badge" style={{ background: STATUS_COLORS[order.status] + '20', color: STATUS_COLORS[order.status], border: `1px solid ${STATUS_COLORS[order.status]}` }}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                    <p className="order-card__total">${order.totalPrice.toFixed(2)}</p>
                  </div>
                </div>
                <div className="order-card__items">
                  {order.orderItems.slice(0, 3).map(item => (
                    <div key={item._id} className="order-card__item">
                      <img src={item.thumbnail} alt={item.name} onError={e => e.target.style.display='none'} />
                    </div>
                  ))}
                  {order.orderItems.length > 3 && <div className="order-card__more">+{order.orderItems.length - 3}</div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
