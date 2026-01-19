import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function BuyersAgent() {
  const steps = ["Find Agent", "Compare", "Engage"];
  const [active, setActive] = useState(0);

  return (
    <div className="page">
      <Sidebar title="Agent Steps" steps={steps} active={active} setActive={setActive} />
      <div className="page-content">
        <h2>Buyers Agent(s)</h2>
        <div className="content-card">Step: {steps[active]}</div>
      </div>
    </div>
  );
}
