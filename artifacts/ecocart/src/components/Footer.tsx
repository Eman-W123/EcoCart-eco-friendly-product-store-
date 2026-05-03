import { Link } from "wouter";

// Footer with EcoCart branding, quick links, and privacy notice
export default function Footer() {
  return (
    <footer className="footer-eco" role="contentinfo" style={{ padding: "3rem 1.25rem 1.5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem", marginBottom: "2rem" }}>

          {/* Brand column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <span style={{ fontSize: "1.4rem" }} aria-hidden="true">🌿</span>
              <span style={{ color: "white", fontSize: "1.3rem", fontWeight: 700, fontFamily: "Poppins, sans-serif" }}>
                Eco<span style={{ color: "hsl(89, 60%, 65%)" }}>Cart</span>
              </span>
            </div>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.7, color: "hsl(148 20% 72%)" }}>
              Helping you live sustainably — one eco-friendly product at a time.
              Shop responsibly, live greener.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 style={{ color: "white", fontWeight: 600, marginBottom: "1rem", fontSize: "1rem" }}>Quick Links</h3>
            <nav aria-label="Footer navigation">
              {[
                { href: "/", label: "Home" },
                { href: "/products", label: "Products" },
                { href: "/calculator", label: "Carbon Calculator" },
                { href: "/register", label: "Register" },
                { href: "/contact", label: "Contact Us" },
              ].map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{ display: "block", color: "hsl(148 20% 72%)", textDecoration: "none", marginBottom: "0.4rem", fontSize: "0.88rem", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "hsl(89, 60%, 70%)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "hsl(148 20% 72%)")}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ color: "white", fontWeight: 600, marginBottom: "1rem", fontSize: "1rem" }}>Contact</h3>
            <p style={{ fontSize: "0.88rem", color: "hsl(148 20% 72%)", marginBottom: "0.4rem" }}>
              📧 support@ecocart.example.com
            </p>
            <p style={{ fontSize: "0.88rem", color: "hsl(148 20% 72%)", marginBottom: "0.4rem" }}>
              📍 Sustainable Street, Green City
            </p>
            <p style={{ fontSize: "0.88rem", color: "hsl(148 20% 72%)" }}>
              ⏰ Mon–Fri, 9am–5pm AEST
            </p>
          </div>

          {/* Privacy notice */}
          <div>
            <h3 style={{ color: "white", fontWeight: 600, marginBottom: "1rem", fontSize: "1rem" }}>Privacy &amp; Ethics</h3>
            <p style={{ fontSize: "0.82rem", color: "hsl(148 20% 65%)", lineHeight: 1.65 }}>
              This is a front-end prototype only. No personal data is stored, collected, or shared.
              Forms are for demonstration purposes only.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "1.25rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
          <p style={{ color: "hsl(148 20% 55%)", fontSize: "0.82rem" }}>
            © 2026 EcoCart. Front-end prototype for ICT101 Web Development Assessment.
          </p>
          <p style={{ color: "hsl(148 20% 45%)", fontSize: "0.78rem" }}>
            No data stored • No backend • For educational purposes only
          </p>
        </div>
      </div>
    </footer>
  );
}
