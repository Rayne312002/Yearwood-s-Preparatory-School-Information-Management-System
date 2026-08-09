import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import '../styles/StaffNavbar.css';
import '../styles/Dashboard.css';
import '../styles/PortalForms.css';
import logo from '../assets/images/YP-logo.png';

const StaffLayout = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/staff/login');
  };

  return (
    <div className="portal-container staff-theme">
      <nav className="staff-navbar">
        <div className="navbar-brand">
          <img src={logo} alt="Yearwood's Prep logo" className="navbar-logo" />
        </div>
        <ul>
          <li><Link to="/staff/dashboard">Dashboard</Link></li>
          <li><Link to="/staff/attendance">Attendance</Link></li>
          <li><Link to="/staff/daycare">Daycare Categories</Link></li>
          <li><Link to="/staff/reports">Reports</Link></li>
          <li><Link to="/staff/settings">Settings</Link></li>
          <li><Link to="/staff/add-child">Add Child</Link></li>
          {role === 'Admin' && (
            <li><Link to="/staff/principal">Principal Tools</Link></li>
          )}
        </ul>
        <div className="navbar-user">
          <span>{role === 'Admin' ? 'Principal' : 'Teacher'}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>
      <Outlet />
    </div>
  );
};

export default StaffLayout;