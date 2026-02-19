import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../../api';
import './Admin.css';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try { const { data } = await API.get('/users'); setUsers(data); }
    catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleRoleChange = async (id, role) => {
    try { await API.put(`/users/${id}/role`, { role }); toast.success('Role updated!'); fetchUsers(); }
    catch { toast.error('Failed to update role'); }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete user "${name}"?`)) return;
    try { await API.delete(`/users/${id}`); toast.success('User deleted'); fetchUsers(); }
    catch (err) { toast.error(err.response?.data?.message || 'Delete failed'); }
  };

  return (
    <div style={{ paddingTop: '70px', paddingBottom: '4rem' }}>
      <div className="container">
        <div className="admin-header">
          <div>
            <h1>Users</h1>
            <Link to="/admin" style={{ fontSize: '0.875rem', color: 'var(--terracotta)' }}>← Dashboard</Link>
          </div>
          <p style={{ color: 'var(--mid-gray)', fontSize: '0.875rem' }}>{users.length} registered users</p>
        </div>

        {loading ? <div className="loader"><div className="spinner"></div></div> : (
          <div style={{ background: 'white', border: '1px solid var(--light-gray)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr></thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: u.role === 'admin' ? 'var(--terracotta)' : 'var(--charcoal)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: '700' }}>{u.name[0]}</div>
                          <strong>{u.name}</strong>
                        </div>
                      </td>
                      <td>{u.email}</td>
                      <td>
                        <span style={{ padding: '0.2rem 0.6rem', borderRadius: '99px', fontSize: '0.72rem', fontWeight: '600', textTransform: 'uppercase', background: u.role === 'admin' ? 'rgba(196,124,90,0.15)' : 'rgba(43,43,43,0.08)', color: u.role === 'admin' ? 'var(--terracotta)' : 'var(--charcoal)' }}>
                          {u.role}
                        </span>
                      </td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <select className="form-input form-select" style={{ padding: '0.35rem 2rem 0.35rem 0.6rem', fontSize: '0.8rem', width: 'auto' }} value={u.role} onChange={e => handleRoleChange(u._id, e.target.value)}>
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                          </select>
                          {u.role !== 'admin' && (
                            <button className="btn btn-sm" style={{ background: 'var(--terracotta)', color: 'white' }} onClick={() => handleDelete(u._id, u.name)}>Delete</button>
                          )}
                        </div>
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

export default AdminUsers;
