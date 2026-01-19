import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>Welcome to BoomScout</h1>
          <p>Find the best suburbs, properties & investment signals.</p>
          <button onClick={() => nav("/market-analysis")} className="btn">
            Explore Market Analysis
          </button>
        </div>
      </section>

      <section className="info">
        <div className="card">Deep Market Analysis</div>
        <div className="card">Buyers Agent Network</div>
        <div className="card">My Suburbs & Properties</div>
      </section>
    </div>
  );
}
