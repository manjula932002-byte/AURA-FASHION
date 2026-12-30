import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart, toggleWishlist, wishlist } = useCart();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColour, setSelectedColour] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const [prodRes, revRes] = await Promise.all([
          api.get(`/products/${id}`),
          api.get(`/reviews/${id}`),
        ]);
        const p = prodRes.data.product;
        setProduct(p);
        setSelectedSize(p.sizes?.[0] || 'M');
        setSelectedColour(p.colours?.[0] || 'Black');
        setReviews(revRes.data.reviews || []);
      } catch {
        setError('Product not found.');
      }
    };
    loadProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      setError('');
      await addToCart(product._id, quantity, selectedSize, selectedColour);
      setMessage('Added to your shopping bag.');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add to bag.');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const { data } = await api.post(`/reviews/${product._id}`, {
        rating,
        comment,
      });
      setReviews((prev) => [data.review, ...prev.filter((r) => r._id !== data.review._id)]);
      setComment('');
      setMessage('Thank you for your review.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review.');
    }
  };

  if (!product) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        {error || 'Loading product details...'}
      </div>
    );
  }

  const isWishlisted = (wishlist.products || []).some(
    (p) => (p._id || p) === product._id
  );
  const displayPrice = product.discountPrice || product.price;
  const imageUrl =
    product.images?.[0]?.url ||
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80';

  return (
    <div className="container section">
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div style={{ background: 'var(--bg-beige)', border: '1px solid var(--border-soft)' }}>
          <img
            src={imageUrl}
            alt={product.name}
            style={{ width: '100%', maxHeight: '620px', objectFit: 'cover' }}
          />
        </div>

        <div>
          <p className="section-eyebrow">
            {product.category?.name} · {product.department}
          </p>
          <h1 className="font-serif" style={{ fontSize: '2.5rem', marginBottom: '12px' }}>
            {product.name}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
              <Star size={16} fill="#c6a769" color="#c6a769" />
              {product.ratingsAverage || 4.5}
            </span>
            <span style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
              ({product.ratingsCount || reviews.length} reviews)
            </span>
            <span className="badge">
              {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', marginBottom: '22px' }}>
            <span style={{ fontSize: '1.75rem', fontWeight: 700 }}>
              ₹{displayPrice.toLocaleString('en-IN')}
            </span>
            {product.discountPrice && (
              <span style={{ textDecoration: 'line-through', color: 'var(--ink-muted)', fontSize: '1.1rem' }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <p style={{ color: 'var(--ink-muted)', marginBottom: '26px', lineHeight: 1.75 }}>
            {product.description}
          </p>

          {/* Size */}
          <div className="form-group">
            <label className="form-label">Select Size</label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {(product.sizes || ['S', 'M', 'L']).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={selectedSize === sz ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Colour */}
          <div className="form-group">
            <label className="form-label">Select Colour</label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {(product.colours || ['Black', 'Beige']).map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => setSelectedColour(col)}
                  className={selectedColour === col ? 'btn btn-gold btn-sm' : 'btn btn-outline btn-sm'}
                >
                  {col}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '24px', flexWrap: 'wrap' }}>
            <input
              type="number"
              min="1"
              max={Math.max(1, product.stock)}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              className="input"
              style={{ width: '90px' }}
            />
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="btn btn-primary"
              style={{ flex: 1, minWidth: '180px' }}
            >
              <ShoppingBag size={18} />
              {product.stock === 0 ? 'Out of Stock' : 'Add to Bag'}
            </button>
            <button
              onClick={() => (user ? toggleWishlist(product._id) : navigate('/login'))}
              className="btn btn-outline"
              aria-label="Wishlist"
            >
              <Heart size={18} fill={isWishlisted ? '#b42318' : 'none'} color={isWishlisted ? '#b42318' : 'currentColor'} />
            </button>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div style={{ marginTop: '64px', paddingTop: '48px', borderTop: '1px solid var(--border-soft)' }}>
        <h2 className="font-serif" style={{ fontSize: '2rem', marginBottom: '24px' }}>
          Client Reviews
        </h2>

        <div className="grid-2">
          <form onSubmit={handleReviewSubmit} style={{ background: 'var(--bg-beige)', padding: '24px', border: '1px solid var(--border-soft)' }}>
            <h3 className="font-serif" style={{ fontSize: '1.35rem', marginBottom: '14px' }}>
              Write a Review
            </h3>
            <div className="form-group">
              <label className="form-label">Rating</label>
              <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="select">
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>
                    {r} Stars
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Your Review</label>
              <textarea
                rows="3"
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience with this piece..."
                className="textarea"
              />
            </div>
            <button type="submit" className="btn btn-primary btn-sm">
              Submit Review
            </button>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {reviews.length === 0 ? (
              <p style={{ color: 'var(--ink-muted)' }}>No reviews yet. Be the first to review.</p>
            ) : (
              reviews.map((rev) => (
                <div
                  key={rev._id}
                  style={{
                    background: 'var(--bg-white)',
                    padding: '18px',
                    border: '1px solid var(--border-soft)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <strong>{rev.user?.name || 'Patron'}</strong>
                    <span>{'★'.repeat(rev.rating)}</span>
                  </div>
                  <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}>{rev.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
