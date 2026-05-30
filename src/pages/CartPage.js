import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CartPage({ cart, removeFromCart }) {
  const navigate = useNavigate();
  const [ordered, setOrdered] = useState(false);
  const total = cart.reduce((sum, c) => sum + c.price, 0);

  if (ordered) {
    return (
      <div className="order-success">
        <div className="success-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h2>Réservation confirmée !</h2>
        <p>Notre équipe vous contactera dans les 24h pour finaliser votre commande.</p>
        <p className="success-ref">Réf : HYN-{Math.floor(Math.random() * 90000) + 10000}</p>
        <button className="btn-primary" onClick={() => navigate("/")}>Retour à l'accueil</button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
          Retour
        </button>
        <h1 className="cart-title">Mon Panier</h1>
        <span className="cart-count">{cart.length} véhicule{cart.length !== 1 ? "s" : ""}</span>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
          </div>
          <h3>Votre panier est vide</h3>
          <p>Découvrez nos véhicules et réservez le vôtre.</p>
          <button className="btn-primary" onClick={() => navigate("/")}>Explorer les modèles</button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((car) => (
              <div key={car.id} className="cart-item">
                <img src={car.image} alt={car.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <div className="cart-item-top">
                    <div>
                      <p className="cart-item-cat">{car.category} • {car.year}</p>
                      <h3 className="cart-item-name">{car.name}</h3>
                      <p className="cart-item-details">{car.color} — {car.fuel} — {car.transmission}</p>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(car.id)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                      </svg>
                    </button>
                  </div>
                  <div className="cart-item-bottom">
                    <p className="cart-item-price">{car.price.toLocaleString("fr-MA")} MAD</p>
                    <button className="btn-financing-small" onClick={() => navigate("/financing")}>Simuler financement</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3 className="summary-title">Récapitulatif</h3>
            <div className="summary-lines">
              {cart.map((car) => (
                <div key={car.id} className="summary-line">
                  <span>{car.name}</span>
                  <span>{car.price.toLocaleString("fr-MA")} MAD</span>
                </div>
              ))}
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>{total.toLocaleString("fr-MA")} MAD</span>
            </div>
            <div className="summary-note">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              Simulation uniquement — aucun paiement requis
            </div>
            <button className="btn-checkout" onClick={() => setOrdered(true)}>
              Confirmer la réservation
            </button>
            <button className="btn-continue" onClick={() => navigate("/")}>
              Continuer mes achats
            </button>
          </div>
        </div>
      )}
    </div>
  );
}