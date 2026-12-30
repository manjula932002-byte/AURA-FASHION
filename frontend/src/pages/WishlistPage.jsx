import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const WishlistPage = () => {
  const { wishlist } = useCart();
  const products = wishlist.products || [];

  return (
    <div className="container section">
      <div className="section-header">
        <p className="section-eyebrow">Saved Pieces</p>
        <h1 className="section-title">My Wishlist</h1>
      </div>

      {products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 0' }}>
          <p style={{ color: 'var(--ink-muted)', marginBottom: '20px' }}>
            You haven&apos;t saved any pieces to your wishlist yet.
          </p>
          <Link to="/shop" className="btn btn-primary">
            Explore Collection
          </Link>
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

export default WishlistPage;
