import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterMsg, setNewsletterMsg] = useState('');

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [featRes, bestRes, newRes] = await Promise.all([
          api.get('/products?featured=true&limit=4'),
          api.get('/products?bestSeller=true&limit=4'),
          api.get('/products?newArrival=true&limit=4'),
        ]);
        setFeatured(featRes.data.products || []);
        setBestSellers(bestRes.data.products || []);
        setNewArrivals(newRes.data.products || []);
      } catch {
        // handled gracefully
      }
    };
    loadHomeData();
  }, []);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterMsg('Thank you for joining the AURA FASHION Privé list.');
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* Hero Banner */}
      <section
        style={{
          background: 'linear-gradient(120deg, #121212 0%, #26211a 100%)',
          color: 'var(--bg-cream)',
          padding: '96px 0',
        }}
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          <div>
            <p className="section-eyebrow" style={{ color: 'var(--gold)' }}>
              Autumn / Winter Atelier
            </p>
            <h1
              className="font-serif"
              style={{ fontSize: 'clamp(2.8rem, 5vw, 4.4rem)', lineHeight: 1.08, marginBottom: '20px' }}
            >
              Timeless Luxury, <br />
              Tailored for Today.
            </h1>
            <p style={{ color: '#d5cfc4', maxWidth: '480px', marginBottom: '32px', fontSize: '1.02rem' }}>
              Discover AURA FASHION&apos;s signature silhouettes crafted in mulberry silk,
              virgin wool, and organic cashmere.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link to="/shop" className="btn btn-gold">
                Explore Collection
              </Link>
              <Link
                to="/new-arrivals"
                className="btn btn-outline"
                style={{ borderColor: 'var(--bg-cream)', color: 'var(--bg-cream)' }}
              >
                New Arrivals
              </Link>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <img
              src="https://images.unsplash.com/photo-1483985988635-76728e1935b8?auto=format&fit=crop&w=1000&q=80"
              alt="AURA FASHION Luxury Editorial"
              style={{
                width: '100%',
                height: '480px',
                objectFit: 'cover',
                border: '1px solid rgba(198, 167, 105, 0.35)',
              }}
            />
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Curated Departments</p>
            <h2 className="section-title">Featured Collections</h2>
          </div>

          <div className="grid-3">
            {[
              {
                title: "Women's Couture",
                to: '/women',
                img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
              },
              {
                title: "Men's Tailoring",
                to: '/men',
                img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
              },
              {
                title: "Kids' Heritage",
                to: '/kids',
                img: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80',
              },
            ].map((col) => (
              <Link
                key={col.title}
                to={col.to}
                style={{ position: 'relative', overflow: 'hidden', height: '380px', display: 'block' }}
              >
                <img
                  src={col.img}
                  alt={col.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(18,18,18,0.72), transparent 55%)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: '24px',
                  }}
                >
                  <h3 className="font-serif" style={{ color: '#fff', fontSize: '1.75rem' }}>
                    {col.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="section" style={{ background: 'var(--bg-beige)' }}>
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Most Coveted</p>
            <h2 className="section-title">Best-Selling Pieces</h2>
          </div>
          <div className="grid-4">
            {bestSellers.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section
        style={{
          background: 'var(--ink-black)',
          color: 'var(--bg-cream)',
          padding: '64px 0',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <p className="section-eyebrow" style={{ color: 'var(--gold)' }}>
            Seasonal Privilege
          </p>
          <h2 className="font-serif" style={{ fontSize: '2.5rem', marginBottom: '12px' }}>
            Up to 20% Off Signature Silk &amp; Cashmere
          </h2>
          <p style={{ color: '#c4beb3', maxWidth: '560px', margin: '0 auto 28px' }}>
            Limited-time atelier pricing on selected evening wear and tailored outerwear.
          </p>
          <Link to="/trending" className="btn btn-gold">
            Shop Trending Offers
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Just Landed</p>
            <h2 className="section-title">New Arrivals</h2>
          </div>
          <div className="grid-4">
            {(newArrivals.length > 0 ? newArrivals : featured).map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'var(--bg-beige)' }}>
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Clientele</p>
            <h2 className="section-title">What Our Patrons Say</h2>
          </div>
          <div className="grid-3">
            {[
              {
                quote:
                  'The Champagne Silk Midi Dress drapes like liquid gold. Impeccable stitching and packaging.',
                author: 'Ananya Sharma, Mumbai',
              },
              {
                quote:
                  'My tailored wool blazer arrived in 48 hours. The fit rivals bespoke Savile Row tailoring.',
                author: 'Rohan Kapoor, New Delhi',
              },
              {
                quote:
                  'Effortless luxury from browsing to checkout. AURA FASHION is my go-to for occasion wear.',
                author: 'Meera Nair, Bengaluru',
              },
            ].map((t) => (
              <div
                key={t.author}
                style={{
                  background: 'var(--bg-white)',
                  padding: '28px',
                  border: '1px solid var(--border-soft)',
                }}
              >
                <p style={{ fontStyle: 'italic', marginBottom: '16px', color: 'var(--ink-black)' }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--gold-dark)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {t.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section">
        <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
          <p className="section-eyebrow">Privé Access</p>
          <h2 className="section-title" style={{ marginBottom: '12px' }}>
            Join the AURA Newsletter
          </h2>
          <p style={{ color: 'var(--ink-muted)', marginBottom: '24px' }}>
            Receive private invitations to seasonal previews and capsule releases.
          </p>
          {newsletterMsg && <div className="alert alert-success">{newsletterMsg}</div>}
          <form onSubmit={handleNewsletter} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="input"
              style={{ flex: 1, minWidth: '220px' }}
            />
            <button type="submit" className="btn btn-primary">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
