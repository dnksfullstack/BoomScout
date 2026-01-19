import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function MySuburbs() {
  const steps = ["Saved Suburbs", "Insights"];
  const [active, setActive] = useState(0);

  return (
    <div className="page">
      <Sidebar title="Suburbs Steps" steps={steps} active={active} setActive={setActive} />
      <div className="page-content">
        <h2>My Suburbs List</h2>
        <div className="content-card">Step: {steps[active]}</div>
      </div>
    </div>
  );
}
