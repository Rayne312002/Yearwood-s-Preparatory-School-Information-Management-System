import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import '../styles/ParentNavbar.css';
import '../styles/Dashboard.css';
import '../styles/PortalForms.css';
import logo from '../assets/images/YP-logo.png';

const ParentLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/parent/login');
  };

  return (
    <div className="portal-container parent-theme">
      <nav className="parent-navbar">
        <div className="navbar-brand">
          <img src={logo} alt="Yearwood's Prep logo" className="navbar-logo" />
        </div>
        <ul>
          <li><Link to="/parent/home">Home</Link></li>
          <li><Link to="/parent/progress">Child Progress</Link></li>
          <li><Link to="/parent/settings">Account Settings</Link></li>
        </ul>
        <div className="navbar-user">
          <span>Parent</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>
      <Outlet />
    </div>
  );
};

export default ParentLayout;