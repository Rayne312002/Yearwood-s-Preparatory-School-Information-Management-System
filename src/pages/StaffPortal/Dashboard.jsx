import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/Dashboard.css';
import '../../styles/DashboardCard.css';
import '../../styles/StaffNavbar.css';
import BackToHome from '../../components/BackToHome';
<BackToHome />

const Dashboard = () => {
  return (
    <div className="portal-container">
    
      <h2>Staff Dashboard</h2>
      <p>Welcome back, Staff! Manage your daily tasks below.</p>

      <nav>
        <ul>
          <li><Link to="/staff/attendance">Attendance</Link></li>
          <li><Link to="/staff/daycare">Daycare Categories</Link></li>
          <li><Link to="/staff/reports">Reports</Link></li>
          <li><Link to="/staff/settings">Settings</Link></li>
          <li><Link to="/staff/add-child">Add Child</Link></li>
        </ul>
      </nav>

      <div className="portal-content">
        <p>Select a section above to manage school data.</p>
      </div>
    </div>
  );
};

export default Dashboard;
