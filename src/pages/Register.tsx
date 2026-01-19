import React from "react";

export default function Register() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Register</h2>
        <input placeholder="Email" />
        <input placeholder="Mobile" />
        <input placeholder="Password" type="password" />
        <label>
          <input type="checkbox" /> I agree to Terms & Conditions
        </label>
        <button className="btn">Register</button>
      </div>
    </div>
  );
}
