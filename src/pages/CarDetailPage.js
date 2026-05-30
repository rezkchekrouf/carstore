import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import carsData from "../data/cars.json";

export default function CarDetailPage({ addToCart, cart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = carsData.find((c) => c.id === parseInt(id));
  const inCart = cart.some((c) => c.id === car?.id);

  if (!car) {
    return (
      <div className="not-found">
        <h2>Véhicule introuvable</h2>
        <button onClick={() => navigate("/")} className="btn-primary">Retour à l'accueil</button>
      </div>
    );
  }

  const fuelColors = {
    "Électrique": "#0ea5e9",
    "Hybride": "#10b981",
    "Essence": "#f59e0b",
    "Diesel": "#6366f1",
  };

  const related = carsData.filter((c) => c.id !== car.id && c.category === car.category).slice(0, 2);

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="19" y1="12" x2="5" y2="12"/>
          <polyline points="12 19 5 12 12 5"/>
        </svg>
        Retour
      </button>

      <div className="detail-grid">
        <div className="detail-img-section">
          <div className="detail-img-wrap">
            <img src={car.image} alt={car.name} className="detail-img" />
            {car.badge && <span className="detail-badge">{car.badge}</span>}
          </div>
          <div className="detail-quick-specs">
            <div className="qspec"><span className="qspec-icon">⚡</span><span className="qspec-val">{car.power}</span><span className="qspec-lab">Puissance</span></div>
            <div className="qspec"><span className="qspec-icon">💺</span><span className="qspec-val">{car.seats}</span><span className="qspec-lab">Places</span></div>
            <div className="qspec"><span className="qspec-icon">🗓️</span><span className="qspec-val">{car.year}</span><span className="qspec-lab">Année</span></div>
            <div className="qspec"><span className="qspec-icon">📍</span><span className="qspec-val">{car.mileage === 0 ? "Neuf" : car.mileage.toLocaleString()}</span><span className="qspec-lab">km</span></div>
          </div>
        </div>

        <div className="detail-info">
          <div className="detail-top">
            <span className="detail-cat">{car.category}</span>
            <span className="detail-fuel-badge" style={{ background: fuelColors[car.fuel] + "22", color: fuelColors[car.fuel], border: `1px solid ${fuelColors[car.fuel]}44` }}>
              {car.fuel}
            </span>
          </div>
          <h1 className="detail-title">{car.name}</h1>
          <p className="detail-color">Couleur : <strong>{car.color}</strong></p>
          <p className="detail-desc">{car.description}</p>

          <div className="specs-table">
            <h3 className="specs-title">Caractéristiques</h3>
            <div className="specs-grid">
              <div className="spec-item"><span className="spec-lab">Carburant</span><span className="spec-val">{car.fuel}</span></div>
              <div className="spec-item"><span className="spec-lab">Transmission</span><span className="spec-val">{car.transmission}</span></div>
              <div className="spec-item"><span className="spec-lab">Puissance</span><span className="spec-val">{car.power}</span></div>
              <div className="spec-item"><span className="spec-lab">Places</span><span className="spec-val">{car.seats}</span></div>
              <div className="spec-item"><span className="spec-lab">Kilométrage</span><span className="spec-val">{car.mileage === 0 ? "Neuf" : `${car.mileage.toLocaleString()} km`}</span></div>
              <div className="spec-item"><span className="spec-lab">Année</span><span className="spec-val">{car.year}</span></div>
            </div>
          </div>

          <div className="features-section">
            <h3 className="specs-title">Équipements</h3>
            <div className="features-list">
              {car.features.map((feat, i) => (
                <span key={i} className="feature-tag">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  {feat}
                </span>
              ))}
            </div>
          </div>

          <div className="detail-purchase">
            <div>
              <p className="purchase-label">Prix de vente</p>
              <p className="purchase-price">{car.price.toLocaleString("fr-MA")} <span>MAD</span></p>
            </div>
            <div className="purchase-actions">
              <button className={`btn-reserve ${inCart ? "btn-reserve-done" : ""}`} onClick={() => addToCart(car)}>
                {inCart ? "✓ Dans votre panier" : "Réserver ce véhicule"}
              </button>
              <button className="btn-test" onClick={() => navigate("/test-drive")}>Essai gratuit</button>
            </div>
          </div>

          <div className="detail-extra-btns">
            <button className="btn-secondary" onClick={() => navigate("/financing")}>
              💳 Simuler le financement
            </button>
            <button className="btn-secondary" onClick={() => navigate("/contact")}>
              📞 Contacter un conseiller
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="related-section">
          <h2 className="section-title">Véhicules similaires</h2>
          <div className="cars-grid">
            {related.map((c) => (
              <div key={c.id} className="car-card" onClick={() => navigate(`/car/${c.id}`)}>
                <div className="car-img-wrap">
                  <img src={c.image} alt={c.name} className="car-img" />
                </div>
                <div className="car-info">
                  <h3 className="car-name">{c.name}</h3>
                  <p className="price-value">{c.price.toLocaleString("fr-MA")} MAD</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}