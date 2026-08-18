import { useState } from "react";
import "./App.css";

const products = [
  {
    name: "Sony WH-1000XM5",
    image:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600",
    prices: [
      { store: "Amazon", price: 29990, color: "#ff9900" },
      { store: "Flipkart", price: 27999, color: "#2874f0" },
      { store: "Croma", price: 28999, color: "#00a651" },
    ],
  },
  {
    name: "Mechanical Gaming Keyboard",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    prices: [
      { store: "Amazon", price: 4999, color: "#ff9900" },
      { store: "Flipkart", price: 4499, color: "#2874f0" },
      { store: "Meesho", price: 3999, color: "#e91e63" },
    ],
  },
  {
    name: "Gaming Headphones",
    image:
      "https://images.unsplash.com/photo-1599669454699-248893623440?w=600",
    prices: [
      { store: "Amazon", price: 5999, color: "#ff9900" },
      { store: "Flipkart", price: 5299, color: "#2874f0" },
      { store: "Croma", price: 5699, color: "#00a651" },
    ],
  },
];

function formatPrice(price) {
  return `₹${price.toLocaleString("en-IN")}`;
}

function App() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setUploadedImage(imageUrl);

    // Later this is where you can send the image
    // to your AI/product recognition backend.
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          <span>✦</span> Price<span>Quest</span>
        </div>

        <div className="nav-links">
          <a href="#compare">Compare</a>
          <a href="#how">How it works</a>
          <a href="#deals">Deals</a>
        </div>

        <button className="login-btn">Sign In</button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg-circle circle-one" />
        <div className="hero-bg-circle circle-two" />

        <div className="hero-content">
          <div className="badge">
            <span>✦</span> AI POWERED PRICE HUNTER
          </div>

          <h1>
            Find it.
            <br />
            <span>Compare it.</span>
            <br />
            Pay less.
          </h1>

          <p className="hero-description">
            Upload a photo of anything you love and let PriceQuest hunt
            across shopping platforms to find the best price.
          </p>

          <div className="search-box">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search for a product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button>Search</button>
          </div>

          <div className="upload-area">
            <label htmlFor="imageUpload">
              <div className="upload-icon">📷</div>

              <div>
                <strong>Upload a product photo</strong>
                <p>Drop an image here or click to browse</p>
              </div>

              <span className="upload-arrow">→</span>
            </label>

            <input
              id="imageUpload"
              type="file"
              accept="image/*"
              onChange={handleUpload}
            />
          </div>

          {uploadedImage && (
            <div className="uploaded-preview">
              <img src={uploadedImage} alt="Uploaded product" />

              <div>
                <strong>Image uploaded!</strong>
                <p>AI product recognition coming next.</p>
              </div>
            </div>
          )}

          <div className="supported">
            <span>Searching across</span>
            <b>Amazon</b>
            <b>Flipkart</b>
            <b>Myntra</b>
            <b>Croma</b>
            <b>Meesho</b>
          </div>
        </div>

        {/* ANIME-STYLE MASCOT */}
        <div className="anime-character">
          <div className="speed-lines" />

          <div className="character-glow" />

          <div className="character">
            <div className="hair">
              <i />
              <i />
              <i />
              <i />
            </div>

            <div className="head">
              <div className="ear left" />
              <div className="ear right" />

              <div className="eye eye-left" />
              <div className="eye eye-right" />

              <div className="mouth" />
            </div>

            <div className="neck" />

            <div className="body">
              <div className="jacket-left" />
              <div className="jacket-right" />
            </div>
          </div>

          <div className="speech">
            <span>✨</span>
            I'll find the
            <br />
            <b>best price!</b>
          </div>
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section className="products-section" id="compare">
        <div className="section-heading">
          <div>
            <span className="small-title">TRENDING SEARCHES</span>
            <h2>Popular products</h2>
          </div>

          <button className="view-all">View all →</button>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => {
            const cheapest = Math.min(
              ...product.prices.map((item) => item.price)
            );

            return (
              <div className="product-card" key={product.name}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />

                  <span className="best-badge">BEST PRICE</span>
                </div>

                <div className="product-info">
                  <h3>{product.name}</h3>

                  <div className="lowest">
                    <span>Starting from</span>
                    <strong>{formatPrice(cheapest)}</strong>
                  </div>

                  <div className="store-list">
                    {product.prices.map((store) => (
                      <div className="store" key={store.store}>
                        <div
                          className="store-logo"
                          style={{ background: store.color }}
                        >
                          {store.store[0]}
                        </div>

                        <span>{store.store}</span>

                        <strong>{formatPrice(store.price)}</strong>
                      </div>
                    ))}
                  </div>

                  <button
                    className="compare-btn"
                    onClick={() => setSelectedProduct(product)}
                  >
                    Compare prices
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how">
        <div className="small-title">HOW IT WORKS</div>

        <h2>
          Your personal
          <span> price hunter.</span>
        </h2>

        <div className="steps">
          <div className="step">
            <div className="step-number">01</div>
            <div className="step-icon">📸</div>
            <h3>Upload</h3>
            <p>Take a picture or upload a product image.</p>
          </div>

          <div className="step">
            <div className="step-number">02</div>
            <div className="step-icon">🤖</div>
            <h3>AI finds it</h3>
            <p>Our AI recognizes the product in your image.</p>
          </div>

          <div className="step">
            <div className="step-number">03</div>
            <div className="step-icon">⚡</div>
            <h3>Compare</h3>
            <p>We compare prices across multiple stores.</p>
          </div>

          <div className="step">
            <div className="step-number">04</div>
            <div className="step-icon">💰</div>
            <h3>Save money</h3>
            <p>Choose the cheapest trusted option.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="logo">
          <span>✦</span> Price<span>Quest</span>
        </div>

        <p>Find more. Pay less. ✦</p>
      </footer>

      {/* MODAL */}
      {selectedProduct && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div>
              <span className="small-title">PRICE COMPARISON</span>

              <h2>{selectedProduct.name}</h2>

              {selectedProduct.prices.map((store) => (
                <div className="modal-store" key={store.store}>
                  <div
                    className="store-logo"
                    style={{ background: store.color }}
                  >
                    {store.store[0]}
                  </div>

                  <strong>{store.store}</strong>

                  <span>{formatPrice(store.price)}</span>

                  <button>Visit →</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;