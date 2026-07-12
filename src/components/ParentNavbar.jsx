import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/ParentNavbar.css";

export default function ParentNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/"); // back to main login
  };

  return (
    <nav className="parent-navbar">
      <div>
        <Link to="/parent-portal/home">Home</Link>
        <Link to="/parent-portal/progress">Progress</Link>
        <Link to="/parent-portal/settings">Settings</Link>
      </div>
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
}
