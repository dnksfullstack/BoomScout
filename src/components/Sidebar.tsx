import React from "react";

export default function Sidebar({
  title,
  steps,
  active,
  setActive,
}: {
  title: string;
  steps: string[];
  active: number;
  setActive: (i: number) => void;
}) {
  return (
    <aside className="sidebar">
      <h3>{title}</h3>
      <ul>
        {steps.map((s, i) => (
          <li key={i} className={active === i ? "active" : ""} onClick={() => setActive(i)}>
            {s}
          </li>
        ))}
      </ul>
    </aside>
  );
}
