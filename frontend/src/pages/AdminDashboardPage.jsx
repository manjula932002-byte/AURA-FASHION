import { useEffect, useState } from 'react';
import api from '../services/api';

const AdminDashboardPage = () => {
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState({ totalSales: 0, totalOrders: 0, totalCustomers: 0, totalProducts: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [msg, setMsg] = useState('');

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    discountPrice: '',
    category: '',
    department: 'women',
    stock: 10,
    sizes: 'S,M,L,XL',
    colours: 'Black,Beige',
    imageUrl: '',
  });

  const loadAll = async () => {
    try {
      const [statsRes, prodRes, catRes, ordRes, custRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/products?limit=50'),
        api.get('/categories'),
        api.get('/orders/admin/all'),
        api.get('/admin/customers'),
      ]);
      setStats(statsRes.data.stats);
      setRecentOrders(statsRes.data.recentOrders || []);
      setProducts(prodRes.data.products || []);
      setCategories(catRes.data.categories || []);
      setOrders(ordRes.data.orders || []);
      setCustomers(custRes.data.customers || []);
      if (catRes.data.categories?.[0] && !form.category) {
        setForm((f) => ({ ...f, category: catRes.data.categories[0]._id }));
      }
    } catch {
      // handled
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    const { data } = await api.post('/products/upload', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    setForm((f) => ({ ...f, imageUrl: data.url }));
    setMsg('Image uploaded.');
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    await api.post('/products', {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
      category: form.category,
      department: form.department,
      stock: Number(form.stock),
      sizes: form.sizes.split(',').map((s) => s.trim()).filter(Boolean),
      colours: form.colours.split(',').map((c) => c.trim()).filter(Boolean),
      images: form.imageUrl ? [{ url: form.imageUrl, alt: form.name }] : [],
      isNewArrival: true,
    });
    setMsg('Product created successfully.');
    setForm({ ...form, name: '', description: '', price: '', discountPrice: '', imageUrl: '' });
    loadAll();
  };

  const handleDeleteProduct = async (id) => {
    await api.delete(`/products/${id}`);
    setMsg('Product deleted.');
    loadAll();
  };

  const handleOrderStatus = async (id, orderStatus) => {
    await api.put(`/orders/admin/${id}/status`, { orderStatus });
    setMsg('Order status updated.');
    loadAll();
  };

  const handleToggleCustomer = async (id) => {
    await api.put(`/admin/customers/${id}/toggle`);
    loadAll();
  };

  return (
    <div className="container section">
      <div className="section-header">
        <p className="section-eyebrow">Atelier Management</p>
        <h1 className="section-title">Admin Dashboard</h1>
      </div>

      {msg && <div className="alert alert-success">{msg}</div>}

      <div style={{ display: 'flex', gap: '10px', marginBottom: '28px', flexWrap: 'wrap' }}>
        {['overview', 'products', 'orders', 'customers'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={tab === t ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div>
          <div className="grid-4" style={{ marginBottom: '36px' }}>
            {[
              { label: 'Total Sales', value: `₹${stats.totalSales.toLocaleString('en-IN')}` },
              { label: 'Total Orders', value: stats.totalOrders },
              { label: 'Total Customers', value: stats.totalCustomers },
              { label: 'Total Products', value: stats.totalProducts },
            ].map((card) => (
              <div
                key={card.label}
                style={{
                  background: 'var(--bg-white)',
                  padding: '24px',
                  border: '1px solid var(--border-soft)',
                }}
              >
                <p style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
                  {card.label}
                </p>
                <h3 className="font-serif" style={{ fontSize: '2rem', marginTop: '6px' }}>
                  {card.value}
                </h3>
              </div>
            ))}
          </div>

          <h2 className="font-serif" style={{ fontSize: '1.6rem', marginBottom: '14px' }}>
            Recent Orders
          </h2>
          <div style={{ background: 'var(--bg-white)', border: '1px solid var(--border-soft)', padding: '16px' }}>
            {recentOrders.map((o) => (
              <div
                key={o._id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '10px 0',
                  borderBottom: '1px solid var(--border-soft)',
                }}
              >
                <span>{o.orderNumber} — {o.user?.name}</span>
                <span>₹{o.totalAmount.toLocaleString('en-IN')} · <strong>{o.orderStatus}</strong></span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'products' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <form
            onSubmit={handleCreateProduct}
            style={{ background: 'var(--bg-white)', padding: '24px', border: '1px solid var(--border-soft)' }}
          >
            <h2 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
              Add New Product
            </h2>
            <div className="form-group">
              <label className="form-label">Product Name</label>
              <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="textarea" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="grid-2" style={{ gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">Price (₹)</label>
                <input type="number" className="input" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Discount Price (₹)</label>
                <input type="number" className="input" value={form.discountPrice} onChange={(e) => setForm({ ...form, discountPrice: e.target.value })} />
              </div>
            </div>
            <div className="grid-2" style={{ gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">Department</label>
                <select className="select" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
                  <option value="women">Women</option>
                  <option value="men">Men</option>
                  <option value="kids">Kids</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {categories.map((c) => (
                    <option key={c._id} value={c._id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Upload Image (Cloudinary)</label>
              <input type="file" accept="image/*" onChange={handleImageUpload} />
            </div>
            <button type="submit" className="btn btn-primary btn-sm">
              Create Product
            </button>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {products.map((p) => (
              <div
                key={p._id}
                style={{
                  background: 'var(--bg-white)',
                  padding: '14px',
                  border: '1px solid var(--border-soft)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <strong>{p.name}</strong>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                    ₹{p.price.toLocaleString('en-IN')} · Stock: {p.stock}
                  </p>
                </div>
                <button onClick={() => handleDeleteProduct(p._id)} className="btn btn-outline btn-sm">
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {orders.map((o) => (
            <div
              key={o._id}
              style={{
                background: 'var(--bg-white)',
                padding: '18px',
                border: '1px solid var(--border-soft)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
              }}
            >
              <div>
                <strong>{o.orderNumber}</strong> · {o.user?.name} ({o.user?.email})
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                  ₹{o.totalAmount.toLocaleString('en-IN')} · {o.paymentMethod} ({o.paymentStatus})
                </p>
              </div>
              <select
                className="select"
                style={{ width: '180px' }}
                value={o.orderStatus}
                onChange={(e) => handleOrderStatus(o._id, e.target.value)}
              >
                {['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'returned'].map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}

      {tab === 'customers' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {customers.map((c) => (
            <div
              key={c._id}
              style={{
                background: 'var(--bg-white)',
                padding: '16px',
                border: '1px solid var(--border-soft)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <strong>{c.name}</strong> ({c.email})
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                  Status: {c.isActive ? 'Active' : 'Deactivated'}
                </p>
              </div>
              <button onClick={() => handleToggleCustomer(c._id)} className="btn btn-outline btn-sm">
                {c.isActive ? 'Deactivate' : 'Activate'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;
