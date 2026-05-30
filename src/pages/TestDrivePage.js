import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import carsData from "../data/cars.json";

export default function TestDrivePage() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    nom: "", prenom: "", email: "", tel: "",
    ville: "", modele: "", date: "", message: ""
  });
  const [errors, setErrors] = useState({});

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.nom.trim()) e.nom = "Nom requis";
    if (!form.prenom.trim()) e.prenom = "Prénom requis";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Email invalide";
    if (!form.tel.match(/^[0-9]{10}$/)) e.tel = "Téléphone invalide (10 chiffres)";
    if (!form.ville) e.ville = "Ville requise";
    if (!form.modele) e.modele = "Modèle requis";
    if (!form.date) e.date = "Date requise";
    return e;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="order-success">
        <div className="success-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h2>Essai confirmé !</h2>
        <p>Votre demande d'essai pour le <strong>{form.modele}</strong> à <strong>{form.ville}</strong> a été enregistrée.</p>
        <p>Nous vous contacterons au <strong>{form.tel}</strong> pour confirmer le rendez-vous.</p>
        <p className="success-ref">{form.date}</p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => navigate("/")}>Retour à l'accueil</button>
          <button className="btn-secondary-dark" onClick={() => navigate("/models")}>Voir d'autres modèles</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-hero-small" style={{ background: "linear-gradient(135deg, #003D7C, #001f40)" }}>
        <h1 className="page-hero-title">Essai Gratuit</h1>
        <p className="page-hero-sub">Réservez votre essai dans l'un de nos showrooms</p>
      </div>

      <div className="form-page">
        <div className="form-container">
          <div className="form-info">
            <h2>Comment ça marche ?</h2>
            <div className="step-list">
              <div className="step"><span className="step-num">1</span><div><strong>Choisissez votre modèle</strong><p>Sélectionnez la voiture que vous souhaitez essayer parmi notre gamme.</p></div></div>
              <div className="step"><span className="step-num">2</span><div><strong>Choisissez votre ville</strong><p>Nous disposons de showrooms à Casablanca, Rabat et Marrakech.</p></div></div>
              <div className="step"><span className="step-num">3</span><div><strong>Confirmez le rendez-vous</strong><p>Notre équipe vous contacte sous 24h pour valider votre créneau.</p></div></div>
            </div>
            <div className="showrooms">
              <h3>Nos Showrooms</h3>
              <div className="showroom-item">📍 <strong>Casablanca</strong> — Bd Zerktouni, Maarif</div>
              <div className="showroom-item">📍 <strong>Rabat</strong> — Av. Mohammed V, Agdal</div>
              <div className="showroom-item">📍 <strong>Marrakech</strong> — Route de Casablanca, Guéliz</div>
            </div>
          </div>

          <form className="form-card" onSubmit={submit} noValidate>
            <h2>Réserver un essai</h2>
            <div className="form-row">
              <div className="form-group">
                <label>Nom *</label>
                <input name="nom" value={form.nom} onChange={handle} placeholder="Dupont" className={errors.nom ? "error" : ""} />
                {errors.nom && <span className="error-msg">{errors.nom}</span>}
              </div>
              <div className="form-group">
                <label>Prénom *</label>
                <input name="prenom" value={form.prenom} onChange={handle} placeholder="Jean" className={errors.prenom ? "error" : ""} />
                {errors.prenom && <span className="error-msg">{errors.prenom}</span>}
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input name="email" type="email" value={form.email} onChange={handle} placeholder="jean@email.com" className={errors.email ? "error" : ""} />
                {errors.email && <span className="error-msg">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label>Téléphone *</label>
                <input name="tel" value={form.tel} onChange={handle} placeholder="0612345678" className={errors.tel ? "error" : ""} />
                {errors.tel && <span className="error-msg">{errors.tel}</span>}
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Ville *</label>
                <select name="ville" value={form.ville} onChange={handle} className={errors.ville ? "error" : ""}>
                  <option value="">Sélectionner</option>
                  <option>Casablanca</option>
                  <option>Rabat</option>
                  <option>Marrakech</option>
                </select>
                {errors.ville && <span className="error-msg">{errors.ville}</span>}
              </div>
              <div className="form-group">
                <label>Modèle souhaité *</label>
                <select name="modele" value={form.modele} onChange={handle} className={errors.modele ? "error" : ""}>
                  <option value="">Sélectionner</option>
                  {carsData.map((c) => <option key={c.id}>{c.name}</option>)}
                </select>
                {errors.modele && <span className="error-msg">{errors.modele}</span>}
              </div>
            </div>
            <div className="form-group">
              <label>Date souhaitée *</label>
              <input name="date" type="date" value={form.date} onChange={handle} min={new Date().toISOString().split("T")[0]} className={errors.date ? "error" : ""} />
              {errors.date && <span className="error-msg">{errors.date}</span>}
            </div>
            <div className="form-group">
              <label>Message (optionnel)</label>
              <textarea name="message" value={form.message} onChange={handle} placeholder="Précisez vos préférences..." rows={3} />
            </div>
            <button type="submit" className="btn-submit">Confirmer ma demande d'essai</button>
          </form>
        </div>
      </div>
    </div>
  );
}