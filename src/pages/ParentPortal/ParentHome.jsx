import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/ParentPortal.css';
import '../../styles/ParentNavbar.css';
import '../../styles/Dashboard.css';
import BackToHome from '../../components/BackToHome';

const ParentHome = () => {
  return (
    <div className="portal-container">
      <h2>Parent Home</h2>
      <p>Welcome to Yearwood's Preparatory School Information Management System.</p>
      <nav className="parent-navbar">
        <ul>
          <li><Link to="/parent/progress">View Child Progress</Link></li>
          <li><Link to="/parent/settings">Account Settings</Link></li>
        </ul>
      </nav>
      <div className="portal-content">
        <p>Select an option above to continue.</p>
      </div>
      <div className="back-home-wrapper">
        <BackToHome />
      </div>
    </div>
  );
};

export default ParentHome;