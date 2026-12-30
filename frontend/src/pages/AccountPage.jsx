import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const AccountPage = () => {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [addresses, setAddresses] = useState([]);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    api.get('/addresses').then((res) => setAddresses(res.data.addresses || [])).catch(() => {});
  }, []);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    const { data } = await api.put('/auth/profile', { name, phone });
    setUser(data.user);
    setMsg('Profile updated successfully.');
  };

  const handleDeleteAddress = async (id) => {
    await api.delete(`/addresses/${id}`);
    setAddresses((prev) => prev.filter((a) => a._id !== id));
  };

  return (
    <div className="container section">
      <div className="section-header">
        <p className="section-eyebrow">Client Profile</p>
        <h1 className="section-title">My Account</h1>
      </div>

      {msg && <div className="alert alert-success">{msg}</div>}

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <form
          onSubmit={handleProfileSave}
          style={{ background: 'var(--bg-white)', padding: '28px', border: '1px solid var(--border-soft)' }}
        >
          <h2 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
            Personal Details
          </h2>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" className="input" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className="input" value={user?.email || ''} disabled />
          </div>
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input type="text" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-primary btn-sm">
              Save Changes
            </button>
            <Link to="/orders" className="btn btn-outline btn-sm">
              View Order History
            </Link>
          </div>
        </form>

        <div style={{ background: 'var(--bg-white)', padding: '28px', border: '1px solid var(--border-soft)' }}>
          <h2 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
            Saved Addresses
          </h2>
          {addresses.length === 0 ? (
            <p style={{ color: 'var(--ink-muted)' }}>No saved addresses yet. Add one during checkout.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {addresses.map((addr) => (
                <div
                  key={addr._id}
                  style={{
                    padding: '14px',
                    background: 'var(--bg-cream)',
                    border: '1px solid var(--border-soft)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <strong>{addr.fullName}</strong> ({addr.label})
                    <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                      {addr.street}, {addr.city}, {addr.state} - {addr.postalCode}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteAddress(addr._id)}
                    className="btn btn-outline btn-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
