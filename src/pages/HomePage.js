import React from "react";
import { useNavigate } from "react-router-dom";
import CarCard from "../components/CarCard";
import carsData from "../data/cars.json";

export default function HomePage({ addToCart, cart }) {
  const navigate = useNavigate();
  const cartIds = cart.map((c) => c.id);
  const featured = carsData.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-sub">Collection 2024</p>
          <h1 className="hero-title">
            Découvrez<br />
            <span className="hero-accent">l'Excellence</span><br />
            Hyundai
          </h1>
          <p className="hero-desc">
            Des véhicules pensés pour demain, disponibles aujourd'hui.
            Innovation, confort et performance réunis.
          </p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => navigate("/models")}>
              Explorer les modèles
            </button>
            <button className="btn-outline" onClick={() => navigate("/test-drive")}>
              Essai gratuit
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-num">6</span><span className="stat-lab">Modèles</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">5★</span><span className="stat-lab">Sécurité</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">3</span><span className="stat-lab">Villes</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=900&q=80" alt="Hyundai" className="hero-img" />
          <div className="hero-glow" />
        </div>
      </section>

      {/* Featured */}
      <section className="cars-section">
        <div className="section-header">
          <h2 className="section-title">Nos Bestsellers</h2>
          <button className="btn-link" onClick={() => navigate("/models")}>Voir tout →</button>
        </div>
        <div className="cars-grid">
          {featured.map((car) => (
            <CarCard key={car.id} car={car} addToCart={addToCart} inCart={cartIds.includes(car.id)} />
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="services-section">
        <div className="services-inner">
          <h2 className="section-title centered">Nos Services</h2>
          <div className="services-grid">
            <div className="service-card" onClick={() => navigate("/financing")}>
              <div className="service-icon">💳</div>
              <h3>Financement</h3>
              <p>Simulez votre crédit auto en ligne en quelques clics.</p>
              <span className="service-link">Simuler →</span>
            </div>
            <div className="service-card" onClick={() => navigate("/test-drive")}>
              <div className="service-icon">🚗</div>
              <h3>Essai Gratuit</h3>
              <p>Réservez un essai dans l'un de nos 3 showrooms.</p>
              <span className="service-link">Réserver →</span>
            </div>
            <div className="service-card" onClick={() => navigate("/contact")}>
              <div className="service-icon">🔧</div>
              <h3>Entretien</h3>
              <p>Prenez rendez-vous pour l'entretien de votre véhicule.</p>
              <span className="service-link">Prendre RDV →</span>
            </div>
            <div className="service-card" onClick={() => navigate("/about")}>
              <div className="service-icon">🛡️</div>
              <h3>Garantie 5 ans</h3>
              <p>Tous nos véhicules neufs bénéficient de 5 ans de garantie.</p>
              <span className="service-link">En savoir plus →</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="cta-inner">
          <h2>Prêt à vivre l'expérience Hyundai ?</h2>
          <p>Planifiez votre essai gratuit dans l'un de nos showrooms au Maroc.</p>
          <div className="cta-btns">
            <button className="btn-primary" onClick={() => navigate("/test-drive")}>Planifier un essai</button>
            <button className="btn-outline" onClick={() => navigate("/contact")}>Nous contacter</button>
          </div>
        </div>
      </section>
    </div>
  );
}