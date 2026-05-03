// Products page — product categories and browsing experience

const categories = [
  {
    emoji: "♻️",
    title: "Reusable Products",
    description: "Durable alternatives to single-use items that help you cut plastic waste every day.",
    ecoBenefit: "Reduces plastic waste",
    products: ["Stainless steel water bottles", "Reusable coffee cups & lids", "Organic cotton shopping bags", "Beeswax food wraps"],
    color: "#e8f5e9",
    borderColor: "hsl(148 55% 78%)",
  },
  {
    emoji: "🌿",
    title: "Biodegradable Products",
    description: "Natural materials that safely break down without harming the environment.",
    ecoBenefit: "Zero plastic pollution",
    products: ["Bamboo cutlery sets", "Compostable packaging", "Eco plates & bowls", "Plant-based bin liners"],
    color: "#f1f8e9",
    borderColor: "hsl(89 40% 78%)",
  },
  {
    emoji: "🧴",
    title: "Organic Lifestyle Products",
    description: "Chemical-free, ethically sourced personal care and household items.",
    ecoBenefit: "Chemical-free living",
    products: ["Organic cotton bags", "Natural skincare range", "Chemical-free cleaning", "Herbal personal care"],
    color: "#fff8e1",
    borderColor: "hsl(40 60% 78%)",
  },
  {
    emoji: "📦",
    title: "Recycled Products",
    description: "Quality goods made from post-consumer recycled materials.",
    ecoBenefit: "Post-consumer recycled",
    products: ["Recycled paper notebooks", "Upcycled accessories", "Recycled glass jars", "Repurposed tote bags"],
    color: "#fce4ec",
    borderColor: "hsl(340 50% 80%)",
  },
  {
    emoji: "☀️",
    title: "Solar & Renewable Energy",
    description: "Harness the power of the sun with our solar-powered gadgets and accessories.",
    ecoBenefit: "Renewable energy use",
    products: ["Solar phone chargers", "Solar garden lights", "Hand-crank torches", "Wind-up radios"],
    color: "#fffde7",
    borderColor: "hsl(54 90% 78%)",
  },
  {
    emoji: "🪴",
    title: "Garden & Outdoor",
    description: "Sustainable gardening tools and supplies for eco-conscious outdoor enthusiasts.",
    ecoBenefit: "Supports biodiversity",
    products: ["Seed starter kits", "Compost bins", "Bamboo garden stakes", "Rain water collectors"],
    color: "#e0f7fa",
    borderColor: "hsl(187 55% 75%)",
  },
];

const allProducts = [
  { name: "Reusable Stainless Steel Bottle", price: "$28.99", emoji: "🍶", category: "Reusable", ecoBenefit: "Reduces single-use plastic" },
  { name: "Bamboo Toothbrush Set (4-pack)", price: "$9.99", emoji: "🪥", category: "Biodegradable", ecoBenefit: "Biodegradable handle" },
  { name: "Organic Cotton Shopping Bag", price: "$14.99", emoji: "🛍️", category: "Organic", ecoBenefit: "Reusable and washable" },
  { name: "Recycled Paper Notebook", price: "$11.50", emoji: "📓", category: "Recycled", ecoBenefit: "Made from recycled materials" },
  { name: "Compostable Food Containers (10pk)", price: "$16.95", emoji: "📦", category: "Biodegradable", ecoBenefit: "Plastic-free packaging" },
  { name: "Solar Powered Charger 10000mAh", price: "$49.99", emoji: "☀️", category: "Solar", ecoBenefit: "Uses renewable energy" },
  { name: "Beeswax Food Wraps (3-pack)", price: "$18.50", emoji: "🍯", category: "Reusable", ecoBenefit: "Replaces cling wrap" },
  { name: "Bamboo Cutlery Travel Set", price: "$12.99", emoji: "🥢", category: "Biodegradable", ecoBenefit: "Zero single-use plastic" },
  { name: "Natural Loofah Sponge", price: "$7.50", emoji: "🧽", category: "Organic", ecoBenefit: "Fully compostable" },
  { name: "Upcycled Canvas Tote Bag", price: "$22.00", emoji: "👜", category: "Recycled", ecoBenefit: "Upcycled materials" },
  { name: "Seed Starter Kit", price: "$19.95", emoji: "🌱", category: "Garden", ecoBenefit: "Supports biodiversity" },
  { name: "Compost Bin Mini Countertop", price: "$34.99", emoji: "🪣", category: "Garden", ecoBenefit: "Reduces landfill waste" },
];

export default function Products() {
  return (
    <main style={{ paddingBottom: "4rem" }}>
      {/* Page header */}
      <div className="hero-gradient" style={{ padding: "3.5rem 1.25rem 3rem", textAlign: "center", color: "white" }}>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, marginBottom: "0.75rem" }}>
          Eco-Friendly Products
        </h1>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1rem", maxWidth: 520, margin: "0 auto" }}>
          Discover our full range of sustainable, recycled, and biodegradable products — curated for conscious living.
        </p>
      </div>

      {/* Prototype notice */}
      <div style={{ maxWidth: 900, margin: "2rem auto 0", padding: "0 1.25rem" }}>
        <div className="info-box">
          <strong>Prototype Notice:</strong> This is a design prototype. Products cannot be added to a cart or purchased.
          Buttons are for demonstration purposes only — no data is stored or processed.
        </div>
      </div>

      {/* Product Categories */}
      <section aria-labelledby="categories-heading" style={{ padding: "3rem 1.25rem", maxWidth: 1200, margin: "0 auto" }}>
        <h2 id="categories-heading" className="section-title" style={{ marginBottom: "0.5rem" }}>Product Categories</h2>
        <p className="section-subtitle">Browse by category to find exactly what you need</p>
        <div className="categories-grid">
          {categories.map((cat, i) => (
            <article
              key={i}
              className="eco-card"
              style={{ borderLeft: `4px solid ${cat.borderColor}` }}
              aria-label={`Category: ${cat.title}`}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                <span style={{ fontSize: "2rem" }} role="img" aria-label={cat.title}>{cat.emoji}</span>
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "hsl(148 40% 12%)" }}>{cat.title}</h3>
              </div>
              <p style={{ fontSize: "0.86rem", color: "hsl(148 20% 38%)", lineHeight: 1.65, marginBottom: "0.85rem" }}>
                {cat.description}
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1rem", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                {cat.products.map((p, j) => (
                  <li key={j} style={{ fontSize: "0.84rem", color: "hsl(148 25% 35%)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <span style={{ color: "hsl(148 55% 36%)", fontWeight: 700 }}>•</span> {p}
                  </li>
                ))}
              </ul>
              <span className="eco-badge">♻ {cat.ecoBenefit}</span>
              <div style={{ marginTop: "1rem" }}>
                <button
                  className="btn-eco-outline"
                  style={{ fontSize: "0.85rem", padding: "0.5rem 1.2rem" }}
                  onClick={() => alert("This is a front-end prototype. Browse functionality is for demonstration only.")}
                  aria-label={`Learn more about ${cat.title}`}
                >
                  Learn More
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* All Products grid */}
      <section className="bg-eco-beige" aria-labelledby="all-products-heading" style={{ padding: "3rem 1.25rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 id="all-products-heading" className="section-title">All Products</h2>
          <p className="section-subtitle">Our full catalogue of sustainable everyday items</p>
          <div className="products-grid">
            {allProducts.map((product, i) => (
              <article
                key={i}
                className="eco-card"
                aria-label={`Product: ${product.name}`}
              >
                <div style={{
                  background: "linear-gradient(135deg, hsl(148 40% 94%), hsl(89 40% 90%))",
                  borderRadius: "0.75rem",
                  height: 120,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "3rem",
                  marginBottom: "0.85rem",
                }} role="img" aria-label={product.name}>
                  {product.emoji}
                </div>
                <span style={{ fontSize: "0.76rem", fontWeight: 600, color: "hsl(148 40% 35%)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {product.category}
                </span>
                <h3 style={{ fontSize: "0.97rem", fontWeight: 700, color: "hsl(148 40% 12%)", margin: "0.25rem 0 0.5rem" }}>
                  {product.name}
                </h3>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.4rem", marginBottom: "0.75rem" }}>
                  <span className="product-price">{product.price}</span>
                  <span className="eco-badge" style={{ fontSize: "0.72rem" }}>♻ {product.ecoBenefit}</span>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button
                    className="btn-eco"
                    style={{ flex: 1, fontSize: "0.82rem", padding: "0.55rem 0.5rem", textAlign: "center" }}
                    onClick={() => alert("This is a front-end prototype. No shopping cart is implemented.")}
                    aria-label={`Add ${product.name} to cart`}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="btn-eco-outline"
                    style={{ fontSize: "0.82rem", padding: "0.55rem 0.85rem" }}
                    onClick={() => alert("Product details — This is a front-end prototype.")}
                    aria-label={`View details for ${product.name}`}
                  >
                    Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
