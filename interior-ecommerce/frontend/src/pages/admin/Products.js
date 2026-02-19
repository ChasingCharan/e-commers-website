import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { productAPI } from '../../api';
import './Admin.css';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState({ name: '', price: '', category: 'Living Room', stock: '', description: '', thumbnail: '', brand: '', material: '', isFeatured: false, isNewArrival: false, discount: 0 });
  const [saving, setSaving] = useState(false);

  const CATEGORIES = ['Living Room', 'Bedroom', 'Dining Room', 'Lighting', 'Decor'];

  const fetchProducts = async () => {
    try {
      const { data } = await productAPI.getAll({ limit: 100 });
      setProducts(data.products);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProducts(); }, []);

  const openCreate = () => { setEditProduct(null); setForm({ name: '', price: '', category: 'Living Room', stock: '', description: '', thumbnail: '', brand: '', material: '', isFeatured: false, isNewArrival: false, discount: 0 }); setShowForm(true); };
  const openEdit = (p) => { setEditProduct(p); setForm({ name: p.name, price: p.price, category: p.category, stock: p.stock, description: p.description, thumbnail: p.thumbnail, brand: p.brand || '', material: p.material || '', isFeatured: p.isFeatured, isNewArrival: p.isNewArrival, discount: p.discount || 0 }); setShowForm(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editProduct) { await productAPI.update(editProduct._id, form); toast.success('Product updated!'); }
      else { await productAPI.create({ ...form, sku: 'SKU-' + Date.now() }); toast.success('Product created!'); }
      setShowForm(false);
      fetchProducts();
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try { await productAPI.delete(id); toast.success('Deleted!'); fetchProducts(); }
    catch (err) { toast.error('Delete failed'); }
  };

  return (
    <div style={{ paddingTop: '70px', paddingBottom: '4rem' }}>
      <div className="container">
        <div className="admin-header">
          <div>
            <h1>Products</h1>
            <Link to="/admin" style={{ fontSize: '0.875rem', color: 'var(--terracotta)' }}>← Dashboard</Link>
          </div>
          <button className="btn btn-primary" onClick={openCreate}>+ Add Product</button>
        </div>

        {showForm && (
          <div style={{ background: 'white', border: '1px solid var(--light-gray)', borderRadius: 'var(--radius)', padding: '2rem', marginBottom: '1.5rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>{editProduct ? 'Edit Product' : 'New Product'}</h3>
            <form onSubmit={handleSave}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group"><label className="form-label">Name *</label><input className="form-input" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Price *</label><input className="form-input" type="number" required value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Category</label><select className="form-input form-select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></div>
                <div className="form-group"><label className="form-label">Stock *</label><input className="form-input" type="number" required value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Brand</label><input className="form-input" value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Material</label><input className="form-input" value={form.material} onChange={e => setForm({ ...form, material: e.target.value })} /></div>
                <div className="form-group" style={{ gridColumn: 'span 2' }}><label className="form-label">Thumbnail URL</label><input className="form-input" value={form.thumbnail} onChange={e => setForm({ ...form, thumbnail: e.target.value })} placeholder="https://..." /></div>
                <div className="form-group" style={{ gridColumn: 'span 2' }}><label className="form-label">Description *</label><textarea className="form-input" rows={3} required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
              </div>
              <div style={{ display: 'flex', gap: '1.5rem', margin: '0.5rem 0 1.25rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer' }}><input type="checkbox" checked={form.isFeatured} onChange={e => setForm({ ...form, isFeatured: e.target.checked })} /> Featured</label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', cursor: 'pointer' }}><input type="checkbox" checked={form.isNewArrival} onChange={e => setForm({ ...form, isNewArrival: e.target.checked })} /> New Arrival</label>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Product'}</button>
                <button className="btn btn-secondary" type="button" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        {loading ? <div className="loader"><div className="spinner"></div></div> : (
          <div style={{ background: 'white', border: '1px solid var(--light-gray)', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Featured</th><th>Actions</th></tr></thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p._id}>
                      <td><img src={p.thumbnail} alt={p.name} style={{ width: '48px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} onError={e => e.target.style.display='none'} /></td>
                      <td><strong>{p.name}</strong></td>
                      <td>{p.category}</td>
                      <td>${p.price.toLocaleString()}</td>
                      <td style={{ color: p.stock < 5 ? 'var(--terracotta)' : 'inherit' }}>{p.stock}</td>
                      <td>{p.isFeatured ? '✦' : '—'}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button className="btn btn-secondary btn-sm" onClick={() => openEdit(p)}>Edit</button>
                          <button className="btn btn-sm" style={{ background: 'var(--terracotta)', color: 'white' }} onClick={() => handleDelete(p._id, p.name)}>Delete</button>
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

export default AdminProducts;
