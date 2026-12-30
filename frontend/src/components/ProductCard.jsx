import { Link, useNavigate } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { user } = useAuth();
  const { wishlist, toggleWishlist } = useCart();
  const navigate = useNavigate();

  const isWishlisted = (wishlist.products || []).some(
    (p) => (p._id || p) === product._id
  );

  const handleWishlist = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    await toggleWishlist(product._id);
  };

  const imageUrl =
    product.images?.[0]?.url ||
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80';

  const displayPrice = product.discountPrice || product.price;

  return (
    <div
      style={{
        background: 'var(--bg-white)',
        border: '1px solid var(--border-soft)',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Link to={`/product/${product._id}`} style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3 / 4', background: 'var(--bg-beige)' }}>
        <img
          src={imageUrl}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {product.discountPrice && (
          <span
            className="badge badge-gold"
            style={{ position: 'absolute', top: '12px', left: '12px' }}
          >
            Offer
          </span>
        )}
        <button
          onClick={handleWishlist}
          aria-label="Toggle Wishlist"
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            border: 'none',
            background: 'rgba(255,255,255,0.92)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Heart
            size={16}
            fill={isWishlisted ? '#b42318' : 'none'}
            color={isWishlisted ? '#b42318' : '#121212'}
          />
        </button>
      </Link>

      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.74rem', color: 'var(--ink-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          <span>{product.category?.name || product.department}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', color: 'var(--ink-black)' }}>
            <Star size={12} fill="#c6a769" color="#c6a769" />
            {product.ratingsAverage || 4.5}
          </span>
        </div>

        <Link
          to={`/product/${product._id}`}
          className="font-serif"
          style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--ink-black)' }}
        >
          {product.name}
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: 'auto', paddingTop: '6px' }}>
          <span style={{ fontWeight: 600, fontSize: '0.98rem' }}>
            ₹{displayPrice.toLocaleString('en-IN')}
          </span>
          {product.discountPrice && (
            <span style={{ textDecoration: 'line-through', color: 'var(--ink-muted)', fontSize: '0.85rem' }}>
              ₹{product.price.toLocaleString('en-IN')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
