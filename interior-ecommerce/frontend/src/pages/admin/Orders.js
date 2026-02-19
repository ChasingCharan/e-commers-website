import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { orderAPI } from '../../api';
import './Admin.css';

const STATUS_COLORS = { pending: '#C9A84C', processing: '#6B8CAE', shipped: '#9CAF88', delivered: '#5A9E6A', cancelled: '#C47C5A' };
const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    try { const { data } = await orderAPI.getAll(); setOrders(data); }
    catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleStatusChange = async (orderId, status) => {
    setUpdatingId(orderId);
    try { await orderAPI.updateStatus(orderId, { status }); toast.success('Status updated!'); fetchOrders(); }
    catch (err) { toast.error('Update failed'); }
    finally { setUpdatingId(null); }
  };

  return (
    <div style={{ paddingTop: '70px', paddingBottom: '4rem' }}>
      <div className="container">
        <div className="admin-header">
          <div>
            <h1>Orders</h1>
            <Link to="/admin" style={{ fontSize: '0.875rem', color: 'var(--terracotta)' }}>← Dashboard</Link>
          </div>
          <p style={{ color: 'var(--mid-gray)', fontSize: '0.875rem' }}>{orders.length} total orders</p>
        </div>

        {loading ? <div className="loader"><div className="spinner"></div></div> : (
          <div style={{ background: 'white', border: '1px solid var(--light-gray)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Total</th><th>Payment</th><th>Status</th><th>Update Status</th></tr></thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o._id}>
                      <td><Link to={`/orders/${o._id}`} style={{ color: 'var(--terracotta)', fontSize: '0.85rem' }}>#{o._id.slice(-8).toUpperCase()}</Link></td>
                      <td>{o.user?.name}<br/><span style={{ fontSize: '0.75rem', color: 'var(--mid-gray)' }}>{o.user?.email}</span></td>
                      <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                      <td><strong>${o.totalPrice.toFixed(2)}</strong></td>
                      <td><span style={{ fontSize: '0.8rem', color: o.isPaid ? 'var(--sage)' : 'var(--terracotta)' }}>{o.isPaid ? '✓ Paid' : '⏳ Pending'}</span></td>
                      <td>
                        <span style={{ padding: '0.2rem 0.6rem', borderRadius: '99px', fontSize: '0.72rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.04em', background: STATUS_COLORS[o.status] + '20', color: STATUS_COLORS[o.status] }}>
                          {o.status}
                        </span>
                      </td>
                      <td>
                        <select className="form-input form-select" style={{ padding: '0.4rem 2rem 0.4rem 0.6rem', fontSize: '0.8rem', minWidth: '130px' }} value={o.status} disabled={updatingId === o._id} onChange={e => handleStatusChange(o._id, e.target.value)}>
                          {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
