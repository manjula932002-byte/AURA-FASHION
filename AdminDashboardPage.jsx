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
    const [editingId, setEditingId] = useState(null);
    const [catName, setCatName] = useState('');
    const [catDesc, setCatDesc] = useState('');
    const [settings, setSettings] = useState({
        storeName: 'AURA FASHION',
        supportEmail: 'concierge@aurafashion.com',
        freeShippingThreshold: 2999,
        shippingFee: 149,
    });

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

    const resetForm = () => {
        setEditingId(null);
        setForm({
            name: '',
            description: '',
            price: '',
            discountPrice: '',
            category: categories[0]?._id || '',
            department: 'women',
            stock: 10,
            sizes: 'S,M,L,XL',
            colours: 'Black,Beige',
            imageUrl: '',
        });
    };

    const handleSaveProduct = async (e) => {
        e.preventDefault();
        const payload = {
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
        };

        if (editingId) {
            await api.put(`/products/${editingId}`, payload);
            setMsg('Product updated successfully.');
        } else {
            await api.post('/products', payload);
            setMsg('Product created successfully.');
        }
        resetForm();
        loadAll();
    };

    const handleEditProduct = (p) => {
        setEditingId(p._id);
        setForm({
            name: p.name,
            description: p.description,
            price: p.price,
            discountPrice: p.discountPrice || '',
            category: p.category?._id || p.category || '',
            department: p.department || 'women',
            stock: p.stock,
            sizes: (p.sizes || []).join(', '),
            colours: (p.colours || []).join(', '),
            imageUrl: p.images?.[0]?.url || '',
        });
        setTab('products');
    };

    const handleDeleteProduct = async (id) => {
        await api.delete(`/products/${id}`);
        setMsg('Product deleted.');
        loadAll();
    };

    const handleCreateCategory = async (e) => {
        e.preventDefault();
        await api.post('/categories', { name: catName, description: catDesc });
        setCatName('');
        setCatDesc('');
        setMsg('Category created.');
        loadAll();
    };

    const handleDeleteCategory = async (id) => {
        await api.delete(`/categories/${id}`);
        setMsg('Category deleted.');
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
                {['overview', 'products', 'categories', 'orders', 'customers', 'settings'].map((t) => (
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
                        onSubmit={handleSaveProduct}
                        style={{ background: 'var(--bg-white)', padding: '24px', border: '1px solid var(--border-soft)' }}
                    >
                        <h2 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
                            {editingId ? 'Edit Product' : 'Add New Product'}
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
                                <label className="form-label">Stock</label>
                                <input type="number" className="input" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Department</label>
                                <select className="select" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
                                    <option value="women">Women</option>
                                    <option value="men">Men</option>
                                    <option value="kids">Kids</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Category</label>
                            <select className="select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                                {categories.map((c) => (
                                    <option key={c._id} value={c._id}>{c.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="grid-2" style={{ gap: '12px' }}>
                            <div className="form-group">
                                <label className="form-label">Sizes (comma-separated)</label>
                                <input className="input" value={form.sizes} onChange={(e) => setForm({ ...form, sizes: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Colours (comma-separated)</label>
                                <input className="input" value={form.colours} onChange={(e) => setForm({ ...form, colours: e.target.value })} />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Upload Image (Cloudinary)</label>
                            <input type="file" accept="image/*" onChange={handleImageUpload} />
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button type="submit" className="btn btn-primary btn-sm">
                                {editingId ? 'Save Changes' : 'Create Product'}
                            </button>
                            {editingId && (
                                <button type="button" onClick={resetForm} className="btn btn-outline btn-sm">
                                    Cancel
                                </button>
                            )}
                        </div>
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
                                    gap: '10px',
                                }}
                            >
                                <div>
                                    <strong>{p.name}</strong>
                                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                                        ₹{p.price.toLocaleString('en-IN')} · Stock: {p.stock}
                                    </p>
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button onClick={() => handleEditProduct(p)} className="btn btn-outline btn-sm">
                                        Edit
                                    </button>
                                    <button onClick={() => handleDeleteProduct(p._id)} className="btn btn-outline btn-sm">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {tab === 'categories' && (
                <div className="grid-2" style={{ alignItems: 'start' }}>
                    <form
                        onSubmit={handleCreateCategory}
                        style={{ background: 'var(--bg-white)', padding: '24px', border: '1px solid var(--border-soft)' }}
                    >
                        <h2 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
                            Add Category
                        </h2>
                        <div className="form-group">
                            <label className="form-label">Category Name</label>
                            <input className="input" required value={catName} onChange={(e) => setCatName(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Description</label>
                            <textarea className="textarea" value={catDesc} onChange={(e) => setCatDesc(e.target.value)} />
                        </div>
                        <button type="submit" className="btn btn-primary btn-sm">
                            Create Category
                        </button>
                    </form>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {categories.map((c) => (
                            <div
                                key={c._id}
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
                                    <strong>{c.name}</strong>
                                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>{c.description}</p>
                                </div>
                                <button onClick={() => handleDeleteCategory(c._id)} className="btn btn-outline btn-sm">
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

            {tab === 'settings' && (
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        setMsg('Store settings saved.');
                    }}
                    style={{ background: 'var(--bg-white)', padding: '24px', border: '1px solid var(--border-soft)', maxWidth: '540px' }}
                >
                    <h2 className="font-serif" style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
                        Store Settings
                    </h2>
                    <div className="form-group">
                        <label className="form-label">Store Name</label>
                        <input className="input" value={settings.storeName} onChange={(e) => setSettings({ ...settings, storeName: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Support Email</label>
                        <input className="input" value={settings.supportEmail} onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })} />
                    </div>
                    <div className="grid-2" style={{ gap: '12px' }}>
                        <div className="form-group">
                            <label className="form-label">Free Shipping Above (₹)</label>
                            <input type="number" className="input" value={settings.freeShippingThreshold} onChange={(e) => setSettings({ ...settings, freeShippingThreshold: Number(e.target.value) })} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Standard Shipping Fee (₹)</label>
                            <input type="number" className="input" value={settings.shippingFee} onChange={(e) => setSettings({ ...settings, shippingFee: Number(e.target.value) })} />
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary btn-sm">
                        Save Settings
                    </button>
                </form>
            )}
        </div>
    );
};

export default AdminDashboardPage;
