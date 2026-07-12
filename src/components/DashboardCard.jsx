import React from "react";
import "../styles/DashboardCard.css";

export default function DashboardCard({ title, value, icon }) {
  return (
    <div className="dashboard-card">
      {icon && <span className="card-icon">{icon}</span>}
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}
