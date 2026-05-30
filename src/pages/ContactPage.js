import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ContactPage() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ nom: "", email: "", tel: "", sujet: "", message: "" });
  const [errors, setErrors] = useState({});

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.nom.trim()) e.nom = "Nom requis";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Email invalide";
    if (!form.sujet) e.sujet = "Sujet requis";
    if (!form.message.trim() || form.message.length < 10) e.message = "Message trop court (min 10 caractères)";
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
        <h2>Message envoyé !</h2>
        <p>Merci <strong>{form.nom}</strong>, nous avons bien reçu votre message.</p>
        <p>Notre équipe vous répondra à <strong>{form.email}</strong> dans les 24h.</p>
        <button className="btn-primary" onClick={() => navigate("/")}>Retour à l'accueil</button>
      </div>
    );
  }

  return (
    <div>
      <div className="page-hero-small" style={{ background: "linear-gradient(135deg, #003D7C, #001f40)" }}>
        <h1 className="page-hero-title">Contactez-nous</h1>
        <p className="page-hero-sub">Notre équipe est à votre disposition</p>
      </div>

      <div className="form-page">
        <div className="form-container">
          <div className="form-info">
            <h2>Nos coordonnées</h2>
            <div className="contact-infos">
              <div className="contact-info-item">
                <span className="ci-icon">📞</span>
                <div><strong>Téléphone</strong><p>0800-HYUNDAI (0800 498 632)</p><p>Lun–Sam : 9h–18h</p></div>
              </div>
              <div className="contact-info-item">
                <span className="ci-icon">✉️</span>
                <div><strong>Email</strong><p>contact@hyundai.ma</p><p>Réponse sous 24h</p></div>
              </div>
              <div className="contact-info-item">
                <span className="ci-icon">📍</span>
                <div>
                  <strong>Showrooms</strong>
                  <p>Casablanca — Bd Zerktouni</p>
                  <p>Rabat — Av. Mohammed V</p>
                  <p>Marrakech — Route de Casa</p>
                </div>
              </div>
            </div>
            <div className="faq-section">
              <h3>Questions fréquentes</h3>
              {[
                { q: "Puis-je réserver en ligne ?", a: "Oui, vous pouvez réserver via notre panier et notre équipe vous recontacte." },
                { q: "Quelle est la durée de garantie ?", a: "Tous nos véhicules neufs bénéficient de 5 ans de garantie constructeur." },
                { q: "Proposez-vous du financement ?", a: "Oui, utilisez notre simulateur de financement ou contactez-nous directement." },
              ].map((item, i) => (
                <details key={i} className="faq-item">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>

          <form className="form-card" onSubmit={submit} noValidate>
            <h2>Envoyer un message</h2>
            <div className="form-group">
              <label>Nom complet *</label>
              <input name="nom" value={form.nom} onChange={handle} placeholder="Jean Dupont" className={errors.nom ? "error" : ""} />
              {errors.nom && <span className="error-msg">{errors.nom}</span>}
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input name="email" type="email" value={form.email} onChange={handle} placeholder="jean@email.com" className={errors.email ? "error" : ""} />
                {errors.email && <span className="error-msg">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label>Téléphone</label>
                <input name="tel" value={form.tel} onChange={handle} placeholder="0612345678" />
              </div>
            </div>
            <div className="form-group">
              <label>Sujet *</label>
              <select name="sujet" value={form.sujet} onChange={handle} className={errors.sujet ? "error" : ""}>
                <option value="">Sélectionner un sujet</option>
                <option>Demande d'information</option>
                <option>Réservation véhicule</option>
                <option>Essai routier</option>
                <option>Financement</option>
                <option>Service après-vente</option>
                <option>Autre</option>
              </select>
              {errors.sujet && <span className="error-msg">{errors.sujet}</span>}
            </div>
            <div className="form-group">
              <label>Message *</label>
              <textarea name="message" value={form.message} onChange={handle} placeholder="Décrivez votre demande..." rows={5} className={errors.message ? "error" : ""} />
              {errors.message && <span className="error-msg">{errors.message}</span>}
            </div>
            <button type="submit" className="btn-submit">Envoyer le message</button>
          </form>
        </div>
      </div>
    </div>
  );
}