import React, { useState } from "react";
import CarCard from "../components/CarCard";
import carsData from "../data/cars.json";

const categories = ["Tous", "SUV", "SUV Compact", "Berline", "Compacte", "Électrique"];
const fuels = ["Tous", "Essence", "Diesel", "Hybride", "Électrique"];

export default function ModelsPage({ addToCart, cart }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [activeFuel, setActiveFuel] = useState("Tous");
  const [sortBy, setSortBy] = useState("default");
  const [priceMax, setPriceMax] = useState(500000);

  const cartIds = cart.map((c) => c.id);

  let filtered = carsData.filter((car) => {
    const matchSearch = car.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "Tous" || car.category === activeCategory;
    const matchFuel = activeFuel === "Tous" || car.fuel === activeFuel;
    const matchPrice = car.price <= priceMax;
    return matchSearch && matchCat && matchFuel && matchPrice;
  });

  if (sortBy === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === "year") filtered = [...filtered].sort((a, b) => b.year - a.year);

  const resetFilters = () => {
    setSearch(""); setActiveCategory("Tous");
    setActiveFuel("Tous"); setSortBy("default"); setPriceMax(500000);
  };

  return (
    <div>
      <div className="page-hero-small" style={{ background: "linear-gradient(135deg, #003D7C, #001f40)" }}>
        <h1 className="page-hero-title">Nos Modèles</h1>
        <p className="page-hero-sub">Découvrez toute la gamme Hyundai disponible au Maroc</p>
      </div>

      <section className="filters-section">
        <div className="filters-bar">
          <div className="search-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="search-icon">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" placeholder="Rechercher un modèle..." className="search-input" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="default">Trier par défaut</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="year">Année</option>
          </select>
          <button className="btn-reset" onClick={resetFilters}>Réinitialiser</button>
        </div>

        <div className="filter-chips">
          <div className="chips-group">
            <span className="chips-label">Catégorie :</span>
            {categories.map((cat) => (
              <button key={cat} className={`chip ${activeCategory === cat ? "chip-active" : ""}`} onClick={() => setActiveCategory(cat)}>{cat}</button>
            ))}
          </div>
          <div className="chips-group">
            <span className="chips-label">Motorisation :</span>
            {fuels.map((f) => (
              <button key={f} className={`chip ${activeFuel === f ? "chip-active" : ""}`} onClick={() => setActiveFuel(f)}>{f}</button>
            ))}
          </div>
          <div className="chips-group">
            <span className="chips-label">Budget max :</span>
            <input type="range" min="100000" max="500000" step="10000" value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="price-range" />
            <span className="price-range-val">{priceMax.toLocaleString("fr-MA")} MAD</span>
          </div>
        </div>
      </section>

      <section className="cars-section">
        <div className="section-header">
          <h2 className="section-title">Véhicules disponibles</h2>
          <span className="result-count">{filtered.length} résultat{filtered.length !== 1 ? "s" : ""}</span>
        </div>
        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>Aucun véhicule ne correspond à votre recherche.</p>
            <button onClick={resetFilters} className="btn-reset-lg">Réinitialiser les filtres</button>
          </div>
        ) : (
          <div className="cars-grid">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} addToCart={addToCart} inCart={cartIds.includes(car.id)} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}