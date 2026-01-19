import React, { useState } from "react";

export default function Login() {
  const [tab, setTab] = useState("buyer");

  return (
    <div className="auth-page">
      <div className="tabs">
        <button onClick={() => setTab("buyer")} className={tab === "buyer" ? "active" : ""}>Buyer</button>
        <button onClick={() => setTab("agent")} className={tab === "agent" ? "active" : ""}>Buyer Agent</button>
      </div>

      {tab === "buyer" ? (
        <div className="auth-card">
          <h2>Buyer Sign In</h2>
          <input placeholder="Email" />
          <input placeholder="Password" type="password" />
          <button className="btn">Sign In</button>
          <a href="#">Continue with Google</a>
        </div>
      ) : (
        <div className="auth-card">
          <h2>Buyer Agent Sign In</h2>
          <input placeholder="Email" />
          <input placeholder="Password" type="password" />
          <button className="btn">Sign In</button>
        </div>
      )}
    </div>
  );
}
