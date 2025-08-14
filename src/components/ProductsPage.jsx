"use client"

export default function ProductsPage() {
  const products = [
    {
      id: 1,
      name: "UltraClean Liquid Detergent",
      category: "Liquid Detergents",
      description: "Powerful stain removal with gentle care for all fabrics",
      features: ["Concentrated formula", "Color protection", "Fresh scent"],
      icon: "🧴",
    },
    {
      id: 2,
      name: "Natural Moisturizing Bar Soap",
      category: "Bar Soaps",
      description: "Enriched with natural oils for soft, healthy skin",
      features: ["100% natural ingredients", "Moisturizing formula", "Hypoallergenic"],
      icon: "🧼",
    },
    {
      id: 3,
      name: "Heavy Duty Degreaser",
      category: "Specialty Cleaners",
      description: "Industrial strength cleaning for tough grease and grime",
      features: ["Fast-acting formula", "Safe on surfaces", "Biodegradable"],
      icon: "🫧",
    },
    {
      id: 4,
      name: "Gentle Baby Wash",
      category: "Specialty Products",
      description: "Extra mild formula designed specifically for baby's delicate skin",
      features: ["Tear-free formula", "Pediatrician tested", "Natural ingredients"],
      icon: "👶",
    },
    {
      id: 5,
      name: "Antibacterial Hand Soap",
      category: "Hand Care",
      description: "Kills 99.9% of germs while keeping hands soft and moisturized",
      features: ["Antibacterial protection", "Moisturizing agents", "Pleasant fragrance"],
      icon: "🤲",
    },
    {
      id: 6,
      name: "Eco-Friendly Dish Soap",
      category: "Kitchen Care",
      description: "Plant-based formula that cuts through grease effectively",
      features: ["Plant-based ingredients", "Grease-cutting power", "Eco-friendly"],
      icon: "🍽️",
    },
  ]

  return (
    <div className="products-page">
      {/* Products Hero */}
      <section className="products-hero">
        <div className="container">
          <h1 className="page-title fade-in">Our Products</h1>
          <p className="page-subtitle fade-in fade-in-delay-1">
            Discover our comprehensive range of premium cleaning solutions
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section">
        <div className="container">
          <div className="products-grid">
            {products.map((product, index) => (
              <div key={product.id} className={`product-card fade-in fade-in-delay-${(index % 3) + 1}`}>
                <div className="product-icon">{product.icon}</div>
                <div className="product-category">{product.category}</div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <ul className="product-features">
                  {product.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
                <button className="btn product-btn">Learn More</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="quality-section">
        <div className="container">
          <h2 className="section-title fade-in">Quality Assurance</h2>
          <div className="quality-content">
            <div className="quality-text fade-in fade-in-delay-1">
              <h3>Rigorous Testing Standards</h3>
              <p>
                Every product undergoes extensive testing in our state-of-the-art laboratories. We test for
                effectiveness, safety, and environmental impact to ensure you receive only the highest quality products.
              </p>
              <ul className="quality-list">
                <li>✓ Dermatologically tested</li>
                <li>✓ Environmentally certified</li>
                <li>✓ Quality control at every stage</li>
                <li>✓ Third-party verified</li>
              </ul>
            </div>
            <div className="quality-image fade-in fade-in-delay-2">
              <div className="image-placeholder">
                <span>🔬</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .products-hero {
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

        .products-section {
          padding: 6rem 0;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 3rem;
        }

        .product-card {
          background: white;
          padding: 3rem 2rem;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease;
          text-align: center;
        }

        .product-card:hover {
          transform: translateY(-10px);
        }

        .product-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
        }

        .product-category {
          color: #667eea;
          font-weight: 600;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 1rem;
        }

        .product-name {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .product-description {
          color: #666;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .product-features {
          list-style: none;
          margin-bottom: 2rem;
          text-align: left;
        }

        .product-features li {
          color: #666;
          margin-bottom: 0.5rem;
          padding-left: 1rem;
          position: relative;
        }

        .product-features li::before {
          content: '•';
          color: #667eea;
          font-weight: bold;
          position: absolute;
          left: 0;
        }

        .product-btn {
          width: 100%;
        }

        .quality-section {
          padding: 6rem 0;
          background: #f8f9fa;
        }

        .quality-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          margin-top: 4rem;
        }

        .quality-text h3 {
          font-size: 2rem;
          color: #2c3e50;
          margin-bottom: 1.5rem;
        }

        .quality-text p {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #666;
          margin-bottom: 2rem;
        }

        .quality-list {
          list-style: none;
        }

        .quality-list li {
          font-size: 1.1rem;
          color: #666;
          margin-bottom: 1rem;
          padding-left: 1.5rem;
          position: relative;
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

        @media (max-width: 768px) {
          .page-title {
            font-size: 2.5rem;
          }

          .products-grid {
            grid-template-columns: 1fr;
          }

          .quality-content {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .quality-text {
            order: 2;
          }

          .quality-image {
            order: 1;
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
