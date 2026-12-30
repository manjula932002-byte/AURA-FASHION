import { useState } from 'react';

export const AboutPage = () => (
  <div className="container section" style={{ maxWidth: '880px' }}>
    <div className="section-header">
      <p className="section-eyebrow">Our Heritage</p>
      <h1 className="section-title">About AURA FASHION</h1>
    </div>
    <p style={{ fontSize: '1.05rem', color: 'var(--ink-muted)', lineHeight: 1.85, marginBottom: '20px' }}>
      Founded with a vision to unite artisanal craftsmanship and contemporary minimalism,
      AURA FASHION creates enduring garments in mulberry silk, European flax linen, and
      ethically sourced cashmere.
    </p>
    <p style={{ fontSize: '1.05rem', color: 'var(--ink-muted)', lineHeight: 1.85 }}>
      Every collection is produced in small batches in our Mumbai atelier, ensuring
      uncompromising attention to drape, tailoring, and sustainable luxury.
    </p>
  </div>
);

export const ContactPage = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  };

  return (
    <div className="container section" style={{ maxWidth: '720px' }}>
      <div className="section-header">
        <p className="section-eyebrow">Client Concierge</p>
        <h1 className="section-title">Contact Us</h1>
      </div>
      {sent && (
        <div className="alert alert-success">
          Thank you for reaching out. Our concierge team will respond within 24 hours.
        </div>
      )}
      <form
        onSubmit={handleSubmit}
        style={{ background: 'var(--bg-white)', padding: '32px', border: '1px solid var(--border-soft)' }}
      >
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input type="text" required className="input" placeholder="Your name" />
        </div>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input type="email" required className="input" placeholder="you@example.com" />
        </div>
        <div className="form-group">
          <label className="form-label">Message</label>
          <textarea rows="4" required className="textarea" placeholder="How may we assist you?" />
        </div>
        <button type="submit" className="btn btn-primary">
          Send Message
        </button>
      </form>
    </div>
  );
};
