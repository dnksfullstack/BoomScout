import React from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">BoomScout</div>

      <nav className="nav">
        <NavLink to="/" className="navlink">Home</NavLink>
        <NavLink to="/market-analysis" className="navlink">Deep Market Analysis</NavLink>
        <NavLink to="/buyers-agent" className="navlink">Buyers Agent(s)</NavLink>
        <NavLink to="/suburbs" className="navlink">My Suburbs List</NavLink>
        <NavLink to="/properties" className="navlink">My Properties</NavLink>
      </nav>

      <div className="auth">
        <NavLink to="/login" className="authlink">Sign In</NavLink>
        <span className="pipe">|</span>
        <NavLink to="/register" className="authlink">Register</NavLink>
      </div>
    </header>
  );
}
