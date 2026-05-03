import { useState } from "react";
import { Link, useLocation } from "wouter";

// Navigation bar component — sticky green header with links to all sections
export default function Navbar() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/calculator", label: "Carbon Calculator" },
    { href: "/register", label: "Register" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="navbar-eco" role="navigation" aria-label="Main navigation">
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.25rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
          <span style={{ fontSize: "1.6rem" }} aria-hidden="true">🌿</span>
          <span style={{ color: "white", fontSize: "1.4rem", fontWeight: 700, fontFamily: "Poppins, sans-serif", letterSpacing: "-0.02em" }}>
            Eco<span style={{ color: "hsl(89, 60%, 65%)" }}>Cart</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="desktop-nav" style={{ display: "flex", gap: "1.75rem" }}>
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link${location === link.href ? " active" : ""}`}
              aria-current={location === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          style={{ background: "none", border: "none", color: "white", cursor: "pointer", fontSize: "1.5rem", padding: "0.25rem" }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{ background: "hsl(148 55% 10%)", padding: "1rem 1.25rem", borderTop: "1px solid rgba(255,255,255,0.1)" }} role="menu">
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              role="menuitem"
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                color: location === link.href ? "hsl(89, 60%, 65%)" : "rgba(255,255,255,0.85)",
                padding: "0.65rem 0",
                fontWeight: 500,
                textDecoration: "none",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                fontSize: "0.95rem"
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
