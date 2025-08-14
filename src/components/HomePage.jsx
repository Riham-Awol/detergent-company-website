"use client"

export default function HomePage() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title fade-in">Premium Cleaning Solutions for Every Need</h1>
            <p className="hero-subtitle fade-in fade-in-delay-1">
              Manufacturing high-quality detergents and soaps since 1985. Trusted by millions of households worldwide.
            </p>
            <div className="hero-buttons fade-in fade-in-delay-2">
              <button className="btn">Explore Products</button>
              <button className="btn btn-secondary">Learn More</button>
            </div>
          </div>
          <div className="hero-image fade-in fade-in-delay-3">
            <div className="product-showcase floating">
              <div className="product-item">🧴</div>
              <div className="product-item">🧼</div>
              <div className="product-item">🫧</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title fade-in">Why Choose CleanCorp?</h2>
          <div className="features-grid">
            <div className="feature-card fade-in fade-in-delay-1">
              <div className="feature-icon">🌿</div>
              <h3>Eco-Friendly</h3>
              <p>Biodegradable formulas that are safe for your family and the environment.</p>
            </div>
            <div className="feature-card fade-in fade-in-delay-2">
              <div className="feature-icon">⚡</div>
              <h3>Powerful Cleaning</h3>
              <p>Advanced formulations that tackle the toughest stains and dirt.</p>
            </div>
            <div className="feature-card fade-in fade-in-delay-3">
              <div className="feature-icon">🏆</div>
              <h3>Award Winning</h3>
              <p>Recognized for quality and innovation in the cleaning industry.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="products-preview">
        <div className="container">
          <h2 className="section-title fade-in">Our Product Range</h2>
          <div className="products-grid">
            <div className="product-category fade-in fade-in-delay-1">
              <div className="category-image">🧴</div>
              <h3>Liquid Detergents</h3>
              <p>Premium liquid formulas for all your laundry needs</p>
            </div>
            <div className="product-category fade-in fade-in-delay-2">
              <div className="category-image">🧼</div>
              <h3>Bar Soaps</h3>
              <p>Natural and moisturizing soaps for daily use</p>
            </div>
            <div className="product-category fade-in fade-in-delay-3">
              <div className="category-image">🫧</div>
              <h3>Specialty Cleaners</h3>
              <p>Targeted solutions for specific cleaning challenges</p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          overflow: hidden;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('/placeholder.svg?height=800&width=1200') center/cover;
          opacity: 0.1;
        }

        .container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 1.5rem;
        }

        .hero-subtitle {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          opacity: 0.9;
          line-height: 1.6;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
        }

        .product-showcase {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 2rem;
          padding: 2rem;
        }

        .product-item {
          font-size: 4rem;
          background: rgba(255, 255, 255, 0.1);
          padding: 2rem;
          border-radius: 20px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: transform 0.3s ease;
        }

        .product-item:hover {
          transform: scale(1.1);
        }

        .features {
          padding: 6rem 0;
          background: #f8f9fa;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 3rem;
          margin-top: 4rem;
        }

        .feature-card {
          background: white;
          padding: 3rem 2rem;
          border-radius: 20px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-10px);
        }

        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1.5rem;
        }

        .feature-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: #2c3e50;
        }

        .feature-card p {
          color: #666;
          line-height: 1.6;
        }

        .products-preview {
          padding: 6rem 0;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 3rem;
          margin-top: 4rem;
        }

        .product-category {
          text-align: center;
          padding: 2rem;
          border-radius: 15px;
          transition: transform 0.3s ease;
        }

        .product-category:hover {
          transform: translateY(-5px);
        }

        .category-image {
          font-size: 4rem;
          margin-bottom: 1.5rem;
        }

        .product-category h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: #2c3e50;
        }

        .product-category p {
          color: #666;
        }

        @media (max-width: 768px) {
          .container {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-buttons {
            justify-content: center;
            flex-wrap: wrap;
          }

          .product-showcase {
            margin-top: 2rem;
          }

          .product-item {
            font-size: 2.5rem;
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  )
}
