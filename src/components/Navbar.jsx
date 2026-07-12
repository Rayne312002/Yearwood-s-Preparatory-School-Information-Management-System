import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/YP-logo.png"; 

export default function Navbar() {
  return (
    <nav className="navbar">
      <img
        src={logo}
        alt="SIMS Logo"
        style={{ height: "40px", marginRight: "10px" }}
      />
      <h2>SIMS</h2>
      <ul>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/attendance">Attendance</Link></li>
        <li><Link to="/reports">Reports</Link></li>
        <li><Link to="/parent-portal">Parent Portal</Link></li>
        <li><Link to="/settings">Settings</Link></li>
      </ul>
    </nav>
  );
}
