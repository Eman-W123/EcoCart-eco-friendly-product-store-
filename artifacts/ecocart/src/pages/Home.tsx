import { Link } from "wouter";

// Home page — hero banner, introduction, featured products, services, ethical commitment

const featuredProducts = [
  {
    name: "Reusable Stainless Steel Bottle",
    description: "Premium double-walled stainless steel keeps drinks cold for 24hrs or hot for 12hrs.",
    price: "$28.99",
    ecoBenefit: "Reduces single-use plastic",
    emoji: "🍶",
    color: "#e8f5e9",
  },
  {
    name: "Bamboo Toothbrush Set",
    description: "Natural bamboo handle with BPA-free soft bristles. Fully compostable handle.",
    price: "$9.99",
    ecoBenefit: "Biodegradable handle",
    emoji: "🪥",
    color: "#f1f8e9",
  },
  {
    name: "Organic Cotton Shopping Bag",
    description: "100% GOTS-certified organic cotton. Holds up to 15kg. Machine washable.",
    price: "$14.99",
    ecoBenefit: "Reusable and washable",
    emoji: "🛍️",
    color: "#fff8e1",
  },
  {
    name: "Recycled Paper Notebook",
    description: "A5 notebook made from 100% post-consumer recycled paper. Lay-flat binding.",
    price: "$11.50",
    ecoBenefit: "Made from recycled materials",
    emoji: "📓",
    color: "#fce4ec",
  },
  {
    name: "Compostable Food Containers",
    description: "Pack of 10 compostable containers made from sugarcane fibre. Microwave-safe.",
    price: "$16.95",
    ecoBenefit: "Plastic-free packaging",
    emoji: "📦",
    color: "#e0f7fa",
  },
  {
    name: "Solar Powered Charger",
    description: "10,000mAh portable solar panel charger with dual USB ports. IPX5 waterproof.",
    price: "$49.99",
    ecoBenefit: "Uses renewable energy",
    emoji: "☀️",
    color: "#fffde7",
  },
];

const services = [
  {
    emoji: "🛒",
    title: "Sustainable Product Shopping",
    description: "Browse a curated selection of certified eco-friendly products, each vetted for environmental impact.",
    color: "#e8f5e9",
  },
  {
    emoji: "🌍",
    title: "Carbon Footprint Awareness",
    description: "Use our interactive calculator to estimate the environmental impact of everyday product choices.",
    color: "#e0f7fa",
  },
  {
    emoji: "🌱",
    title: "Eco Lifestyle Guidance",
    description: "Learn how to reduce waste, switch to sustainable alternatives, and live a greener life.",
    color: "#f1f8e9",
  },
  {
    emoji: "💬",
    title: "Customer Support",
    description: "Our dedicated team is here to answer your questions about sustainable products and orders.",
    color: "#fff8e1",
  },
];

export default function Home() {
  return (
    <main>
      {/* ── Hero Banner ── */}
      <section className="hero-gradient fade-in-up" aria-labelledby="hero-heading" style={{ padding: "5rem 1.25rem 4.5rem", textAlign: "center", color: "white" }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <div style={{ display: "inline-block", background: "rgba(255,255,255,0.12)", borderRadius: 9999, padding: "0.35rem 1rem", marginBottom: "1.5rem", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.05em" }}>
            🌿 &nbsp;Eco-Friendly &nbsp;·&nbsp; Sustainable &nbsp;·&nbsp; Responsible
          </div>
          <h1 id="hero-heading" style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", fontWeight: 800, lineHeight: 1.15, marginBottom: "1.2rem", letterSpacing: "-0.03em" }}>
            Shop Sustainable.<br />Live Greener.
          </h1>
          <p style={{ fontSize: "1.12rem", lineHeight: 1.75, color: "rgba(255,255,255,0.85)", marginBottom: "2.25rem", maxWidth: 560, margin: "0 auto 2.25rem" }}>
            Discover eco-friendly products that help reduce waste, protect the planet, and support responsible living.
          </p>
          <div className="hero-btns" style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/products" className="btn-eco" style={{ background: "white", color: "hsl(148, 55%, 28%)" }}>
              Explore Products
            </Link>
            <Link href="/calculator" className="btn-eco-outline" style={{ borderColor: "rgba(255,255,255,0.7)", color: "white" }}>
              Calculate Carbon Footprint
            </Link>
          </div>
        </div>
      </section>

      {/* ── Introduction ── */}
      <section aria-labelledby="intro-heading" style={{ padding: "3.5rem 1.25rem", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ background: "white", borderRadius: "1.25rem", padding: "2.5rem", boxShadow: "0 4px 24px rgba(26,92,56,0.08)", border: "1px solid hsl(148 20% 90%)", display: "flex", gap: "2rem", flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ fontSize: "4rem" }} aria-hidden="true">🌱</div>
          <div style={{ flex: 1, minWidth: 240 }}>
            <h2 id="intro-heading" style={{ color: "hsl(148 55% 22%)", fontSize: "1.4rem", marginBottom: "0.75rem" }}>
              About EcoCart
            </h2>
            <p style={{ color: "hsl(148 20% 35%)", lineHeight: 1.8, fontSize: "0.97rem" }}>
              EcoCart is an online eco-friendly product store that offers reusable, recyclable, biodegradable, and sustainable products.
              The website encourages customers to make environmentally responsible choices while providing tools such as a
              <strong style={{ color: "hsl(148 55% 28%)" }}> carbon footprint calculator</strong> to raise awareness of product impact.
              Every purchase from EcoCart contributes to a cleaner, greener future for generations to come.
            </p>
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="bg-eco-beige" aria-labelledby="products-heading" style={{ padding: "4rem 1.25rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2 id="products-heading" className="section-title">Featured Products</h2>
            <p className="section-subtitle">Carefully selected for their environmental benefits and quality</p>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product, i) => (
              <article
                key={i}
                className="eco-card"
                aria-label={`Product: ${product.name}`}
              >
                {/* Product image placeholder */}
                <div
                  style={{
                    background: product.color,
                    borderRadius: "0.75rem",
                    height: 140,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "3.5rem",
                    marginBottom: "1rem",
                  }}
                  role="img"
                  aria-label={`${product.name} icon`}
                >
                  {product.emoji}
                </div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "hsl(148 40% 12%)", marginBottom: "0.4rem" }}>
                  {product.name}
                </h3>
                <p style={{ fontSize: "0.87rem", color: "hsl(148 20% 40%)", marginBottom: "0.85rem", lineHeight: 1.6 }}>
                  {product.description}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                  <span className="product-price">{product.price}</span>
                  <span className="eco-badge">♻ {product.ecoBenefit}</span>
                </div>
                <button
                  className="btn-eco"
                  style={{ width: "100%", marginTop: "1rem", textAlign: "center" }}
                  onClick={() => alert("This is a front-end prototype. No shopping cart or checkout is implemented.")}
                  aria-label={`Add ${product.name} to cart`}
                >
                  Add to Cart
                </button>
              </article>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/products" className="btn-eco-outline">View All Products</Link>
          </div>
        </div>
      </section>

      {/* ── Eco Services ── */}
      <section aria-labelledby="services-heading" style={{ padding: "4rem 1.25rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2 id="services-heading" className="section-title">Our Eco Services</h2>
            <p className="section-subtitle">Everything you need for a sustainable lifestyle</p>
          </div>
          <div className="services-grid">
            {services.map((service, i) => (
              <article key={i} className="eco-card" style={{ textAlign: "center" }} aria-label={`Service: ${service.title}`}>
                <div style={{ background: service.color, borderRadius: "50%", width: 72, height: 72, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", margin: "0 auto 1rem" }} role="img" aria-label={`${service.title} icon`}>
                  {service.emoji}
                </div>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "hsl(148 40% 12%)", marginBottom: "0.5rem" }}>
                  {service.title}
                </h3>
                <p style={{ fontSize: "0.87rem", color: "hsl(148 20% 40%)", lineHeight: 1.65 }}>
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Ethical Design Notice ── */}
      <section className="bg-eco-green-light" aria-labelledby="ethical-heading" style={{ padding: "4rem 1.25rem" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }} aria-hidden="true">⚖️</div>
          <h2 id="ethical-heading" className="section-title">Our Ethical Commitment</h2>
          <p style={{ color: "hsl(148 20% 35%)", lineHeight: 1.85, fontSize: "0.97rem", marginBottom: "1.5rem" }}>
            EcoCart is designed with privacy, transparency, and responsible sustainability communication in mind.
            The website avoids misleading environmental claims and clearly states that the carbon footprint calculator
            provides estimated results for awareness purposes only. Customer forms request only necessary information,
            and this prototype does not store or share user data.
          </p>
          <div className="info-box" style={{ textAlign: "left", maxWidth: 560, margin: "0 auto" }}>
            <strong>Note:</strong> EcoCart avoids misleading environmental claims. Carbon calculator results are
            estimates only and are designed for awareness, not scientific certification. This is a front-end prototype —
            no personal data is stored, collected, or processed.
          </div>
        </div>
      </section>

      {/* ── Call to Action ── */}
      <section style={{ padding: "4rem 1.25rem", textAlign: "center" }} aria-labelledby="cta-heading">
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 id="cta-heading" className="section-title">Ready to Go Green?</h2>
          <p className="section-subtitle">Join thousands of conscious shoppers making a real difference</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/register" className="btn-eco">Create Account</Link>
            <Link href="/contact" className="btn-eco-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
