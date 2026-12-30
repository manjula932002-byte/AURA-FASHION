import { useEffect, useState } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const ShopPage = ({
  title = 'All Collections',
  subtitle = 'Explore our complete luxury wardrobe',
  defaultDepartment = 'all',
  onlyNewArrivals = false,
  onlyTrending = false,
}) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState(defaultDepartment);
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    setDepartment(defaultDepartment);
  }, [defaultDepartment]);

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data.categories || [])).catch(() => {});
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (search) params.append('search', search);
        if (department && department !== 'all') params.append('department', department);
        if (category && category !== 'all') params.append('category', category);
        if (sort) params.append('sort', sort);
        if (onlyNewArrivals) params.append('newArrival', 'true');
        if (onlyTrending) params.append('trending', 'true');

        const { data } = await api.get(`/products?${params.toString()}`);
        setProducts(data.products || []);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [search, department, category, sort, onlyNewArrivals, onlyTrending]);

  return (
    <div className="container section">
      <div className="section-header">
        <p className="section-eyebrow">AURA FASHION</p>
        <h1 className="section-title">{title}</h1>
        <p style={{ color: 'var(--ink-muted)', marginTop: '6px' }}>{subtitle}</p>
      </div>

      {/* Filters */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '14px',
          marginBottom: '36px',
          padding: '20px',
          background: 'var(--bg-beige)',
          border: '1px solid var(--border-soft)',
        }}
      >
        <input
          type="text"
          placeholder="Search pieces..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input"
        />

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="select"
        >
          <option value="all">All Departments</option>
          <option value="women">Women</option>
          <option value="men">Men</option>
          <option value="kids">Kids</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="select"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)} className="select">
          <option value="newest">Newest First</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', padding: '48px 0' }}>Loading collection...</p>
      ) : products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px 0', color: 'var(--ink-muted)' }}>
          No products matched your current filters.
        </div>
      ) : (
        <div className="grid-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ShopPage;
