import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import MarketAnalysis from "./pages/MarketAnalysis";
import BuyersAgent from "./pages/BuyersAgent";
import MySuburbs from "./pages/MySuburbs";
import MyProperties from "./pages/MyProperties";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/market-analysis" element={<MarketAnalysis />} />
          <Route path="/buyers-agent" element={<BuyersAgent />} />
          <Route path="/suburbs" element={<MySuburbs />} />
          <Route path="/properties" element={<MyProperties />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
