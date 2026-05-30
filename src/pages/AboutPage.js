import React from "react";
import { useNavigate } from "react-router-dom";

const timeline = [
  { year: "1967", text: "Fondation de Hyundai Motor Company en Corée du Sud." },
  { year: "1986", text: "Lancement de l'Excel — première exportation massive vers les États-Unis." },
  { year: "1998", text: "Acquisition de Kia Motors. Hyundai devient un groupe mondial." },
  { year: "2009", text: "Lancement du label Blue Drive pour les motorisations écologiques." },
  { year: "2021", text: "Création de la marque Ioniq, dédiée aux véhicules 100% électriques." },
  { year: "2024", text: "Hyundai Maroc étend son réseau à Casablanca, Rabat et Marrakech." },
];

const values = [
  { icon: "🌱", title: "Durabilité", desc: "Engagement vers une mobilité 100% électrique d'ici 2035." },
  { icon: "🔬", title: "Innovation", desc: "Plus de 3 milliards investis en R&D chaque année." },
  { icon: "🤝", title: "Confiance", desc: "Garantie 5 ans et service après-vente de qualité." },
  { icon: "🌍", title: "Accessibilité", desc: "Des véhicules pour tous les profils et tous les budgets." },
];

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="page-hero-small" style={{ background: "linear-gradient(135deg, #003D7C, #001f40)" }}>
        <h1 className="page-hero-title">À Propos de Hyundai Maroc</h1>
        <p className="page-hero-sub">Notre histoire, nos valeurs, notre engagement</p>
      </div>

      <section className="about-section">
        <div className="about-inner">
          <div className="about-intro">
            <div className="about-text">
              <h2>Une marque mondiale, une présence locale</h2>
              <p>Hyundai Motor Company est l'un des constructeurs automobiles les plus importants au monde. Présent au Maroc depuis plus de 20 ans, Hyundai Maroc propose une gamme complète de véhicules neufs et d'occasion, avec un réseau de concessionnaires dans les principales villes du Royaume.</p>
              <p>Notre mission : vous offrir des véhicules innovants, fiables et accessibles, accompagnés d'un service après-vente d'excellence.</p>
              <button className="btn-primary" onClick={() => navigate("/contact")}>Nous contacter</button>
            </div>
            <div className="about-img-wrap">
              <img src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&q=80" alt="Showroom Hyundai" className="about-img" />
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="values-inner">
          <h2 className="section-title centered">Nos Valeurs</h2>
          <div className="values-grid">
            {values.map((v, i) => (
              <div key={i} className="value-card">
                <span className="value-icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="timeline-section">
        <div className="timeline-inner">
          <h2 className="section-title centered">Notre Histoire</h2>
          <div className="timeline">
            {timeline.map((item, i) => (
              <div key={i} className={`timeline-item ${i % 2 === 0 ? "left" : "right"}`}>
                <div className="timeline-dot" />
                <div className="timeline-card">
                  <span className="timeline-year">{item.year}</span>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-inner">
          {[
            { num: "57 ans", lab: "d'existence" },
            { num: "200+", lab: "pays couverts" },
            { num: "7M+", lab: "véhicules/an" },
            { num: "5★", lab: "sécurité NCAP" },
          ].map((s, i) => (
            <div key={i} className="big-stat">
              <span className="big-stat-num">{s.num}</span>
              <span className="big-stat-lab">{s.lab}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-banner">
        <div className="cta-inner">
          <h2>Rejoignez la famille Hyundai</h2>
          <p>Découvrez nos modèles et trouvez le véhicule qui vous correspond.</p>
          <div className="cta-btns">
            <button className="btn-primary" onClick={() => navigate("/models")}>Voir les modèles</button>
            <button className="btn-outline" onClick={() => navigate("/test-drive")}>Essai gratuit</button>
          </div>
        </div>
      </section>
    </div>
  );
}