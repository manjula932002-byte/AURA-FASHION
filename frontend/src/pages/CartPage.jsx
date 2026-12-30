import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cart, cartSubtotal, updateCartItem, removeCartItem } = useCart();
  const items = cart.items || [];
  const shipping = cartSubtotal >= 2999 || cartSubtotal === 0 ? 0 : 149;

  return (
    <div className="container section">
      <div className="section-header">
        <p className="section-eyebrow">Your Selection</p>
        <h1 className="section-title">Shopping Bag</h1>
      </div>

      {items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 0' }}>
          <p style={{ color: 'var(--ink-muted)', marginBottom: '20px' }}>
            Your shopping bag is currently empty.
          </p>
          <Link to="/shop" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {items.map((item) => {
              const p = item.product;
              if (!p) return null;
              const unitPrice = p.discountPrice || p.price;
              return (
                <div
                  key={item._id}
                  style={{
                    display: 'flex',
                    gap: '16px',
                    padding: '16px',
                    background: 'var(--bg-white)',
                    border: '1px solid var(--border-soft)',
                    alignItems: 'center',
                  }}
                >
                  <img
                    src={
                      p.images?.[0]?.url ||
                      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&q=80'
                    }
                    alt={p.name}
                    style={{ width: '90px', height: '115px', objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1 }}>
                    <Link to={`/product/${p._id}`} className="font-serif" style={{ fontSize: '1.2rem', fontWeight: 600 }}>
                      {p.name}
                    </Link>
                    <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', margin: '4px 0' }}>
                      Size: {item.size} · Colour: {item.colour}
                    </p>
                    <p style={{ fontWeight: 600 }}>₹{unitPrice.toLocaleString('en-IN')}</p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                      onClick={() => updateCartItem(item._id, item.quantity - 1)}
                      className="btn btn-outline btn-sm"
                    >
                      -
                    </button>
                    <span style={{ minWidth: '24px', textAlign: 'center' }}>{item.quantity}</span>
                    <button
                      onClick={() => updateCartItem(item._id, item.quantity + 1)}
                      className="btn btn-outline btn-sm"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeCartItem(item._id)}
                    style={{ background: 'none', border: 'none', color: 'var(--danger)' }}
                    aria-label="Remove item"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              );
            })}
          </div>

          <div
            style={{
              background: 'var(--bg-beige)',
              padding: '28px',
              border: '1px solid var(--border-soft)',
            }}
          >
            <h2 className="font-serif" style={{ fontSize: '1.6rem', marginBottom: '18px' }}>
              Order Summary
            </h2>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span>Subtotal</span>
              <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Complimentary' : `₹${shipping}`}</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: '14px',
                borderTop: '1px solid var(--border-soft)',
                fontWeight: 700,
                fontSize: '1.15rem',
                marginBottom: '22px',
              }}
            >
              <span>Total</span>
              <span>₹{(cartSubtotal + shipping).toLocaleString('en-IN')}</span>
            </div>
            <Link to="/checkout" className="btn btn-primary" style={{ width: '100%' }}>
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
