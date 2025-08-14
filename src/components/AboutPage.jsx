"use client"

export default function AboutPage() {
  return (
    <div className="about-page">
      {/* About Hero */}
      <section className="about-hero">
        <div className="container">
          <h1 className="page-title fade-in">About CleanCorp</h1>
          <p className="page-subtitle fade-in fade-in-delay-1">
            Leading the cleaning industry with innovation, quality, and sustainability since 1985
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="company-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text fade-in">
              <h2>Our Story</h2>
              <p>
                Founded in 1985 by Maria Rodriguez, CleanCorp began as a small family business with a simple mission: to
                create cleaning products that are both effective and safe for families. What started in a small garage
                has grown into one of the most trusted names in the cleaning industry.
              </p>
              <p>
                Today, we manufacture over 200 different products, serving millions of households and businesses
                worldwide. Our commitment to quality, innovation, and environmental responsibility remains at the heart
                of everything we do.
              </p>
            </div>
            <div className="story-image fade-in fade-in-delay-1">
              <div className="image-placeholder">
                <span>🏭</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values">
        <div className="container">
          <h2 className="section-title fade-in">Our Values</h2>
          <div className="values-grid">
            <div className="value-card fade-in fade-in-delay-1">
              <div className="value-icon">🌍</div>
              <h3>Sustainability</h3>
              <p>
                We're committed to protecting our planet through eco-friendly formulations and sustainable manufacturing
                practices.
              </p>
            </div>
            <div className="value-card fade-in fade-in-delay-2">
              <div className="value-icon">🔬</div>
              <h3>Innovation</h3>
              <p>Continuous research and development to bring you the most advanced cleaning solutions available.</p>
            </div>
            <div className="value-card fade-in fade-in-delay-3">
              <div className="value-icon">👨‍👩‍👧‍👦</div>
              <h3>Family Safety</h3>
              <p>Every product is rigorously tested to ensure it's safe for your family and pets.</p>
            </div>
            <div className="value-card fade-in fade-in-delay-1">
              <div className="value-icon">⭐</div>
              <h3>Quality</h3>
              <p>We never compromise on quality, ensuring every product meets our highest standards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="statistics">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item fade-in fade-in-delay-1">
              <div className="stat-number">38+</div>
              <div className="stat-label">Years of Excellence</div>
            </div>
            <div className="stat-item fade-in fade-in-delay-2">
              <div className="stat-number">200+</div>
              <div className="stat-label">Products</div>
            </div>
            <div className="stat-item fade-in fade-in-delay-3">
              <div className="stat-number">50+</div>
              <div className="stat-label">Countries Served</div>
            </div>
            <div className="stat-item fade-in fade-in-delay-1">
              <div className="stat-number">10M+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .about-hero {
          padding: 6rem 0 4rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          text-align: center;
        }

        .page-title {
          font-size: 3rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
        }

        .page-subtitle {
          font-size: 1.2rem;
          opacity: 0.9;
          max-width: 600px;
          margin: 0 auto;
        }

        .company-story {
          padding: 6rem 0;
        }

        .story-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .story-text h2 {
          font-size: 2.5rem;
          margin-bottom: 2rem;
          color: #2c3e50;
        }

        .story-text p {
          font-size: 1.1rem;
          line-height: 1.8;
          margin-bottom: 1.5rem;
          color: #666;
        }

        .image-placeholder {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 20px;
          height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 6rem;
          color: white;
        }

        .values {
          padding: 6rem 0;
          background: #f8f9fa;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 3rem;
          margin-top: 4rem;
        }

        .value-card {
          background: white;
          padding: 3rem 2rem;
          border-radius: 20px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease;
        }

        .value-card:hover {
          transform: translateY(-10px);
        }

        .value-icon {
          font-size: 3rem;
          margin-bottom: 1.5rem;
        }

        .value-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: #2c3e50;
        }

        .value-card p {
          color: #666;
          line-height: 1.6;
        }

        .statistics {
          padding: 6rem 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 3rem;
        }

        .stat-item {
          text-align: center;
        }

        .stat-number {
          font-size: 3rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 1.1rem;
          opacity: 0.9;
        }

        @media (max-width: 768px) {
          .page-title {
            font-size: 2.5rem;
          }

          .story-content {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .story-text h2 {
            font-size: 2rem;
          }

          .image-placeholder {
            height: 300px;
            font-size: 4rem;
          }
        }
      `}</style>
    </div>
  )
}
