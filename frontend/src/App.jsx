import { useState } from "react";
import "./styles/theme.css";
const products = [
  { id: 1, name: "Elegant Floral Dress", price: 1499, category: "Women", image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600" },
  { id: 2, name: "Classic Summer Outfit", price: 1299, category: "Women", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600" },
  { id: 3, name: "Premium Men's Wear", price: 1799, category: "Men", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600" },
  { id: 4, name: "Chic Fashion Dress", price: 1999, category: "Women", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600" },
  { id: 5, name: "Modern Casual Wear", price: 999, category: "Men", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600" },
  { id: 6, name: "Luxury Evening Dress", price: 2499, category: "Women", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600" }
];

export default function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const filtered = products.filter(p =>
    (category === "All" || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  function addToCart(product) {
    setCart(old => [...old, product]);
  }

  return (
    <div className="website">
      <div className="announcement">
        FREE SHIPPING ON ORDERS ABOVE ₹1999
      </div>

      <header className="navbar">
        <h1 className="logo">AURA<span> FASHION.</span></h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="cart-button">
          🛍️ Cart ({cart.length})
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p>THE NEW FASHION COLLECTION</p>
          <h2>Discover Your<br />Own Style.</h2>
          <p>Elegance is not about being noticed.<br />
            It's about being remembered.</p>
          <a className="shop-button" href="#shop">EXPLORE COLLECTION</a>
        </div>
      </section>

      <section className="categories">
        <p className="small-heading">CURATED FOR YOU</p>
        <h2>Shop by Category</h2>
        <div className="category-buttons">
          {["All", "Women", "Men"].map(item => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="shop-section" id="shop">
        <div className="shop-heading">
          <div>
            <p className="small-heading">OUR SELECTION</p>
            <h2>Featured Collection</h2>
          </div>
          <input
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="product-grid">
          {filtered.map(product => (
            <article className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <div className="product-info">
                <p>{product.category}'s Collection</p>
                <h3>{product.name}</h3>
                <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                <button onClick={() => addToCart(product)}>
                  ADD TO CART
                </button>
              </div>
            </article>
          ))}
          {filtered.length === 0 && <p>No products found.</p>}
        </div>
      </section>

      <section className="about" id="about">
        <p>OUR PHILOSOPHY</p>
        <h2>Fashion that speaks your personality.</h2>
        <p>Discover timeless styles, beautiful collections and
          everyday elegance with AURA FASHION.</p>
      </section>

      <footer id="contact">
        <h2>AURA FASHION.</h2>
        <p>Style. Elegance. Confidence.</p>
        <p>© 2026 AURA FASHION. All rights reserved.</p>
      </footer>
    </div>
  );
}