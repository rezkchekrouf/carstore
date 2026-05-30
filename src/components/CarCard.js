import React from "react";
import { useNavigate } from "react-router-dom";

const badgeColors = {
  "Nouveau": "badge-blue",
  "Populaire": "badge-green",
  "Électrique": "badge-teal",
  "Occasion": "badge-amber",
};

export default function CarCard({ car, addToCart, inCart }) {
  const navigate = useNavigate();

  const fuelIcon = {
    "Essence": "⛽",
    "Hybride": "🔋",
    "Électrique": "⚡",
    "Diesel": "🛢️",
  };

  return (
    <div className="car-card" onClick={() => navigate(`/car/${car.id}`)}>
      <div className="car-img-wrap">
        <img src={car.image} alt={car.name} className="car-img" />
        {car.badge && (
          <span className={`car-badge ${badgeColors[car.badge] || "badge-blue"}`}>
            {car.badge}
          </span>
        )}
      </div>
      <div className="car-info">
        <div className="car-meta">
          <span className="car-category">{car.category}</span>
          <span className="car-year">{car.year}</span>
        </div>
        <h3 className="car-name">{car.name}</h3>
        <div className="car-specs">
          <span>{fuelIcon[car.fuel]} {car.fuel}</span>
          <span>🚗 {car.transmission}</span>
          <span>💺 {car.seats} places</span>
        </div>
        <div className="car-footer">
          <div className="car-price">
            <span className="price-label">À partir de</span>
            <span className="price-value">{car.price.toLocaleString("fr-MA")} MAD</span>
          </div>
          <button
            className={`btn-cart ${inCart ? "btn-cart-added" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              addToCart(car);
            }}
          >
            {inCart ? (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Ajouté
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 01-8 0"/>
                </svg>
                Réserver
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}