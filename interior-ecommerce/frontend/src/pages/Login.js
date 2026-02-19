import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

export const Login = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login(form.email, form.password);
    if (res.success) { toast.success('Welcome back!'); navigate(from); }
    else toast.error(res.message);
  };

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <div className="auth-panel__left">
          <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800" alt="Interior" />
          <div className="auth-panel__overlay">
            <h2>Elevate Your Space</h2>
            <p>Premium interior pieces for the discerning homeowner.</p>
          </div>
        </div>
        <div className="auth-panel__right">
          <div className="auth-form-wrap">
            <div className="auth-logo">
              <span>LUMIÈRE</span>
              <small>INTERIOR</small>
            </div>
            <h2>Welcome Back</h2>
            <p>Sign in to your account to continue</p>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="hello@example.com" />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <input className="form-input" type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Your password" />
              </div>
              <button className="btn btn-primary auth-btn" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
            </form>
            <p className="auth-switch">Don't have an account? <Link to="/register">Create one →</Link></p>
            <div className="auth-demo">
              <p><strong>Demo accounts:</strong></p>
              <p>Admin: admin@interior.com / admin123</p>
              <p>User: john@example.com / user123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Register = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { toast.error('Passwords do not match'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    const res = await register(form.name, form.email, form.password);
    if (res.success) { toast.success('Account created!'); navigate('/'); }
    else toast.error(res.message);
  };

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <div className="auth-panel__left">
          <img src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800" alt="Interior" />
          <div className="auth-panel__overlay">
            <h2>Design Your Dream Home</h2>
            <p>Join thousands of homeowners who trust Lumière.</p>
          </div>
        </div>
        <div className="auth-panel__right">
          <div className="auth-form-wrap">
            <div className="auth-logo"><span>LUMIÈRE</span><small>INTERIOR</small></div>
            <h2>Create Account</h2>
            <p>Join our community of design lovers</p>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Jane Doe" />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="hello@example.com" />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <input className="form-input" type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="At least 6 characters" />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <input className="form-input" type="password" required value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })} placeholder="Repeat your password" />
              </div>
              <button className="btn btn-primary auth-btn" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create Account'}</button>
            </form>
            <p className="auth-switch">Already have an account? <Link to="/login">Sign in →</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
