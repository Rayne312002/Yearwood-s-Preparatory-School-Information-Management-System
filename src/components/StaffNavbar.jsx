import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/StaffNavbar.css"; // ✅ fixed path

export default function StaffNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/"); // back to Yearwood Prep Home
  };

  return (
    <nav className="staff-navbar">
      <div>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/attendance">Attendance</Link>
        <Link to="/reports">Reports</Link>
        <Link to="/settings">Settings</Link>
        <Link to="/add-child">Add Child</Link>
      </div>
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
}
