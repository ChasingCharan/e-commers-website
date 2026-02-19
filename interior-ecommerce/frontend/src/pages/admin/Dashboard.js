import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI, orderAPI } from '../../api';
import './Admin.css';

const Dashboard = () => {
  const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0, users: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([productAPI.getAll({ limit: 1 }), orderAPI.getAll()]).then(([pRes, oRes]) => {
      const orders = oRes.data;
      setStats({
        products: pRes.data.total || 0,
        orders: orders.length,
        revenue: orders.reduce((s, o) => s + o.totalPrice, 0),
        pending: orders.filter(o => o.status === 'pending').length,
      });
      setRecentOrders(orders.slice(0, 8));
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const StatCard = ({ label, value, color, link }) => (
    <Link to={link} className="admin-stat-card" style={{ borderTop: `3px solid ${color}` }}>
      <div className="admin-stat-card__value">{value}</div>
      <div className="admin-stat-card__label">{label}</div>
    </Link>
  );

  if (loading) return <div className="loader"><div className="spinner"></div></div>;

  const STATUS_COLORS = { pending: '#C9A84C', processing: '#6B8CAE', shipped: '#9CAF88', delivered: '#5A9E6A', cancelled: '#C47C5A' };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <div className="admin-nav-links">
          <Link to="/admin/products" className="btn btn-secondary btn-sm">Products</Link>
          <Link to="/admin/orders" className="btn btn-secondary btn-sm">Orders</Link>
          <Link to="/admin/users" className="btn btn-secondary btn-sm">Users</Link>
        </div>
      </div>

      <div className="admin-stats">
        <StatCard label="Total Products" value={stats.products} color="var(--terracotta)" link="/admin/products" />
        <StatCard label="Total Orders" value={stats.orders} color="var(--gold)" link="/admin/orders" />
        <StatCard label="Total Revenue" value={`$${stats.revenue.toLocaleString('en', { minimumFractionDigits: 2 })}`} color="var(--sage)" link="/admin/orders" />
        <StatCard label="Pending Orders" value={stats.pending} color="#6B8CAE" link="/admin/orders" />
      </div>

      <div style={{ background: 'white', border: '1px solid var(--light-gray)', borderRadius: 'var(--radius)', padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h3>Recent Orders</h3>
          <Link to="/admin/orders" style={{ fontSize: '0.8rem', color: 'var(--terracotta)' }}>View All →</Link>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr>
            </thead>
            <tbody>
              {recentOrders.map(o => (
                <tr key={o._id}>
                  <td><Link to={`/orders/${o._id}`} style={{ color: 'var(--terracotta)', fontSize: '0.85rem' }}>#{o._id.slice(-8).toUpperCase()}</Link></td>
                  <td>{o.user?.name || 'Guest'}</td>
                  <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td><strong>${o.totalPrice.toFixed(2)}</strong></td>
                  <td>
                    <span style={{ padding: '0.2rem 0.6rem', borderRadius: '99px', fontSize: '0.72rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.04em', background: STATUS_COLORS[o.status] + '20', color: STATUS_COLORS[o.status] }}>
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
