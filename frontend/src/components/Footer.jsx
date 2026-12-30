import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer
      style={{
        background: 'var(--ink-black)',
        color: 'var(--bg-cream)',
        padding: '64px 0 32px',
        marginTop: '48px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '40px',
            paddingBottom: '48px',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <div>
            <h3
              className="font-serif"
              style={{ fontSize: '1.6rem', letterSpacing: '0.15em', marginBottom: '14px' }}
            >
              AURA <span style={{ color: 'var(--gold)' }}>FASHION</span>
            </h3>
            <p style={{ color: '#c4beb3', fontSize: '0.9rem', lineHeight: 1.7 }}>
              Contemporary luxury fashion house crafting timeless silhouettes in
              mulberry silk, organic linen, and tailored cashmere.
            </p>
          </div>

          <div>
            <h4
              style={{
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: 'var(--gold)',
                marginBottom: '16px',
              }}
            >
              Collections
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: '#d8d2c7' }}>
              <li><Link to="/women">Women&apos;s Fashion</Link></li>
              <li><Link to="/men">Men&apos;s Fashion</Link></li>
              <li><Link to="/kids">Kids&apos; Fashion</Link></li>
              <li><Link to="/new-arrivals">New Arrivals</Link></li>
              <li><Link to="/trending">Trending Collections</Link></li>
            </ul>
          </div>

          <div>
            <h4
              style={{
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: 'var(--gold)',
                marginBottom: '16px',
              }}
            >
              Client Care
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: '#d8d2c7' }}>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/account">My Account</Link></li>
              <li><Link to="/orders">Order History</Link></li>
            </ul>
          </div>

          <div>
            <h4
              style={{
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: 'var(--gold)',
                marginBottom: '16px',
              }}
            >
              Atelier
            </h4>
            <p style={{ color: '#c4beb3', fontSize: '0.9rem', lineHeight: 1.7 }}>
              14, Luxury Boulevard, Bandra West<br />
              Mumbai 400050, India<br />
              concierge@aurafashion.com<br />
              +91 22 4000 8899
            </p>
          </div>
        </div>

        <div
          style={{
            paddingTop: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.82rem',
            color: '#9e978b',
          }}
        >
          <span>© {new Date().getFullYear()} AURA FASHION. All rights reserved.</span>
          <span>Crafted with timeless elegance.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
