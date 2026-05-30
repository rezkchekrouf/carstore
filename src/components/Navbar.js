import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar({ cart }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const itemCount = cart.length;

  const isActive = (path) => location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-h">H</span>
          <span className="brand-text">YUNDAI</span>
          <span className="brand-tag">MAROC</span>
        </Link>

        <div className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <Link to="/" className={isActive("/")} onClick={() => setMenuOpen(false)}>Accueil</Link>
          <Link to="/models" className={isActive("/models")} onClick={() => setMenuOpen(false)}>Modèles</Link>
          <Link to="/financing" className={isActive("/financing")} onClick={() => setMenuOpen(false)}>Financement</Link>
          <Link to="/about" className={isActive("/about")} onClick={() => setMenuOpen(false)}>À propos</Link>
          <Link to="/contact" className={isActive("/contact")} onClick={() => setMenuOpen(false)}>Contact</Link>
        </div>

        <div className="navbar-actions">
          <button className="cart-btn" onClick={() => { navigate("/cart"); setMenuOpen(false); }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </button>
          <button className="burger" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}