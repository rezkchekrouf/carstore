import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import carsData from "../data/cars.json";

export default function FinancingPage() {
  const navigate = useNavigate();
  const [prix, setPrix] = useState(285000);
  const [apport, setApport] = useState(50000);
  const [duree, setDuree] = useState(48);
  const [taux, setTaux] = useState(5.5);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ nom: "", email: "", tel: "" });

  const montantFinance = prix - apport;
  const tauxMensuel = taux / 100 / 12;
  const mensualite = tauxMensuel > 0
    ? (montantFinance * tauxMensuel) / (1 - Math.pow(1 + tauxMensuel, -duree))
    : montantFinance / duree;
  const totalRembourse = mensualite * duree;
  const coutCredit = totalRembourse - montantFinance;

  const handleForm = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submitDemande = (e) => {
    e.preventDefault();
    if (form.nom && form.email && form.tel) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="order-success">
        <div className="success-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h2>Demande envoyée !</h2>
        <p>Votre simulation a été transmise à nos conseillers financiers.</p>
        <p>Mensualité estimée : <strong>{Math.round(mensualite).toLocaleString("fr-MA")} MAD/mois</strong></p>
        <p>Nous vous contacterons au <strong>{form.tel}</strong> sous 24h.</p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => navigate("/")}>Retour à l'accueil</button>
          <button className="btn-secondary-dark" onClick={() => navigate("/models")}>Voir les modèles</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-hero-small" style={{ background: "linear-gradient(135deg, #003D7C, #001f40)" }}>
        <h1 className="page-hero-title">Simulateur de Financement</h1>
        <p className="page-hero-sub">Calculez vos mensualités en temps réel</p>
      </div>

      <div className="financing-page">
        <div className="financing-grid">
          {/* Simulateur */}
          <div className="simulator-card">
            <h2>Paramètres du prêt</h2>

            <div className="sim-group">
              <div className="sim-label-row">
                <label>Prix du véhicule</label>
                <span className="sim-val">{prix.toLocaleString("fr-MA")} MAD</span>
              </div>
              <input type="range" min="100000" max="500000" step="5000" value={prix} onChange={(e) => setPrix(Number(e.target.value))} className="price-range" />
              <div className="sim-hint">
                <span>Ou choisir un modèle :</span>
                <select onChange={(e) => setPrix(Number(e.target.value))} defaultValue="">
                  <option value="" disabled>Sélectionner</option>
                  {carsData.map((c) => <option key={c.id} value={c.price}>{c.name} — {c.price.toLocaleString("fr-MA")} MAD</option>)}
                </select>
              </div>
            </div>

            <div className="sim-group">
              <div className="sim-label-row">
                <label>Apport initial</label>
                <span className="sim-val">{apport.toLocaleString("fr-MA")} MAD ({Math.round(apport / prix * 100)}%)</span>
              </div>
              <input type="range" min="0" max={prix} step="5000" value={apport} onChange={(e) => setApport(Number(e.target.value))} className="price-range" />
            </div>

            <div className="sim-group">
              <div className="sim-label-row">
                <label>Durée du crédit</label>
                <span className="sim-val">{duree} mois ({duree / 12} ans)</span>
              </div>
              <div className="duration-btns">
                {[12, 24, 36, 48, 60, 72].map((d) => (
                  <button key={d} className={`dur-btn ${duree === d ? "dur-active" : ""}`} onClick={() => setDuree(d)}>{d}m</button>
                ))}
              </div>
            </div>

            <div className="sim-group">
              <div className="sim-label-row">
                <label>Taux d'intérêt annuel</label>
                <span className="sim-val">{taux}%</span>
              </div>
              <input type="range" min="3" max="12" step="0.5" value={taux} onChange={(e) => setTaux(Number(e.target.value))} className="price-range" />
            </div>
          </div>

          {/* Résultats */}
          <div className="results-card">
            <h2>Résultats de la simulation</h2>

            <div className="result-main">
              <span className="result-label">Mensualité estimée</span>
              <span className="result-big">{Math.round(mensualite).toLocaleString("fr-MA")} <span>MAD/mois</span></span>
            </div>

            <div className="result-details">
              <div className="result-item">
                <span>Prix du véhicule</span>
                <strong>{prix.toLocaleString("fr-MA")} MAD</strong>
              </div>
              <div className="result-item">
                <span>Apport</span>
                <strong>- {apport.toLocaleString("fr-MA")} MAD</strong>
              </div>
              <div className="result-item">
                <span>Montant financé</span>
                <strong>{montantFinance.toLocaleString("fr-MA")} MAD</strong>
              </div>
              <div className="result-item">
                <span>Durée</span>
                <strong>{duree} mois</strong>
              </div>
              <div className="result-item">
                <span>Taux annuel</span>
                <strong>{taux}%</strong>
              </div>
              <div className="result-item border-top">
                <span>Total remboursé</span>
                <strong>{Math.round(totalRembourse).toLocaleString("fr-MA")} MAD</strong>
              </div>
              <div className="result-item">
                <span>Coût du crédit</span>
                <strong className="cost-credit">{Math.round(coutCredit).toLocaleString("fr-MA")} MAD</strong>
              </div>
            </div>

            <div className="result-note">
              ⚠️ Simulation indicative — les taux réels peuvent varier selon votre profil.
            </div>

            <form onSubmit={submitDemande} className="financing-form">
              <h3>Obtenir une offre personnalisée</h3>
              <input name="nom" value={form.nom} onChange={handleForm} placeholder="Votre nom *" required />
              <input name="email" type="email" value={form.email} onChange={handleForm} placeholder="Votre email *" required />
              <input name="tel" value={form.tel} onChange={handleForm} placeholder="Votre téléphone *" required />
              <button type="submit" className="btn-submit">Envoyer ma demande de financement</button>
            </form>

            <button className="btn-continue" style={{ marginTop: "12px", width: "100%" }} onClick={() => navigate("/models")}>
              Voir les modèles disponibles
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}