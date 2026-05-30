import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-h">H</span>
          <span className="brand-text-footer">YUNDAI MAROC</span>
          <p className="footer-tagline">New Thinking. New Possibilities.</p>
        </div>
        <div className="footer-cols">
          <div className="footer-col">
            <h4>Modèles</h4>
            <ul>
              <li><Link to="/models">SUV & Crossover</Link></li>
              <li><Link to="/models">Berlines</Link></li>
              <li><Link to="/models">Électriques</Link></li>
              <li><Link to="/models">Compactes</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link to="/financing">Financement</Link></li>
              <li><Link to="/test-drive">Essai gratuit</Link></li>
              <li><Link to="/contact">Entretien</Link></li>
              <li><Link to="/about">Garantie</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><Link to="/contact">Casablanca</Link></li>
              <li><Link to="/contact">Rabat</Link></li>
              <li><Link to="/contact">Marrakech</Link></li>
              <li><a href="tel:0800000000">0800-HYUNDAI</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 Hyundai Maroc — Projet démo React. Tous droits réservés.</p>
      </div>
    </footer>
  );
}