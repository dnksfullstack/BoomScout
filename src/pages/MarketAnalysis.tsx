import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function MarketAnalysis() {
  const steps = ["Trends", "Growth", "Risk"];
  const [active, setActive] = useState(0);

  return (
    <div className="page">
      <Sidebar title="Market Steps" steps={steps} active={active} setActive={setActive} />
      <div className="page-content">
        <h2>Deep Market Analysis</h2>
        <div className="content-card">Step: {steps[active]}</div>
      </div>
    </div>
  );
}
