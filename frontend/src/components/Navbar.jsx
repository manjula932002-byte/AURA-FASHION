import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, User, ShieldCheck, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const { cartCount, wishlist } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/men', label: 'Men' },
    { to: '/women', label: 'Women' },
    { to: '/kids', label: 'Kids' },
    { to: '/new-arrivals', label: 'New Arrivals' },
    { to: '/trending', label: 'Trending' },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(250, 247, 242, 0.96)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--border-soft)',
      }}
    >
      <div
        style={{
          background: 'var(--ink-black)',
          color: 'var(--bg-cream)',
          textAlign: 'center',
          fontSize: '0.74rem',
          letterSpacing: '0.16em',
          padding: '7px 12px',
          textTransform: 'uppercase',
        }}
      >
        Complimentary Express Shipping on Orders Above ₹2,999 | Luxury Crafted
      </div>

      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '74px',
        }}
      >
        <Link
          to="/"
          className="font-serif"
          style={{
            fontSize: '1.75rem',
            fontWeight: 600,
            letterSpacing: '0.18em',
            color: 'var(--ink-black)',
          }}
        >
          AURA <span style={{ color: 'var(--gold-dark)' }}>FASHION</span>
        </Link>

        <nav
          style={{
            display: 'flex',
            gap: '22px',
            alignItems: 'center',
          }}
          className="desktop-nav"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              style={({ isActive }) => ({
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: isActive ? 'var(--gold-dark)' : 'var(--ink-black)',
                borderBottom: isActive ? '1px solid var(--gold-dark)' : 'none',
                paddingBottom: '2px',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {isAdmin && (
            <Link
              to="/admin"
              title="Admin Dashboard"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--gold-dark)',
                textTransform: 'uppercase',
              }}
            >
              <ShieldCheck size={18} />
              Admin
            </Link>
          )}

          <Link to="/wishlist" title="Wishlist" style={{ position: 'relative' }}>
            <Heart size={20} />
            {(wishlist.products?.length || 0) > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-6px',
                  right: '-8px',
                  background: 'var(--gold)',
                  color: 'var(--ink-black)',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  borderRadius: '999px',
                  padding: '1px 5px',
                }}
              >
                {wishlist.products.length}
              </span>
            )}
          </Link>

          <Link to="/cart" title="Shopping Cart" style={{ position: 'relative' }}>
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-6px',
                  right: '-8px',
                  background: 'var(--ink-black)',
                  color: 'var(--bg-white)',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  borderRadius: '999px',
                  padding: '1px 5px',
                }}
              >
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Link
                to="/account"
                title="My Account"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.82rem', fontWeight: 600 }}
              >
                <User size={19} />
                <span>{user.name.split(' ')[0]}</span>
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="btn btn-outline btn-sm"
                style={{ padding: '5px 10px', fontSize: '0.7rem' }}
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">
              Sign In
            </Link>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
            }}
            className="mobile-menu-btn"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          style={{
            background: 'var(--bg-cream)',
            borderTop: '1px solid var(--border-soft)',
            padding: '16px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              style={{
                fontSize: '0.88rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 960px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
