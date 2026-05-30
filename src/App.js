import React, { useState } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CarDetailPage from "./pages/CarDetailPage";
import CartPage from "./pages/CartPage";
import ModelsPage from "./pages/ModelsPage";
import AboutPage from "./pages/AboutPage";
import TestDrivePage from "./pages/TestDrivePage";
import ContactPage from "./pages/ContactPage";
import FinancingPage from "./pages/FinancingPage";

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (car) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === car.id);
      if (exists) return prev;
      return [...prev, { ...car, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <Router>
      <div className="app-wrapper">
        <Navbar cart={cart} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage addToCart={addToCart} cart={cart} />} />
            <Route path="/models" element={<ModelsPage addToCart={addToCart} cart={cart} />} />
            <Route path="/car/:id" element={<CarDetailPage addToCart={addToCart} cart={cart} />} />
            <Route path="/cart" element={<CartPage cart={cart} removeFromCart={removeFromCart} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/test-drive" element={<TestDrivePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/financing" element={<FinancingPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}