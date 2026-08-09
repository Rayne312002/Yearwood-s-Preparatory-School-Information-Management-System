import React from 'react';
import '../../styles/ParentPortal.css';
import '../../styles/Dashboard.css';

const ParentHome = () => {
  return (
    <div className="portal-container">
      <h2>Parent Home</h2>
      <p>Welcome to Yearwood's Preparatory School Information Management System.</p>

      <div className="stat-cards">
        <div className="stat-card stat-card-green">
          <h3>Child's Attendance Today</h3>
          <p>Present</p>
        </div>
        <div className="stat-card stat-card-yellow">
          <h3>This Week's Attendance</h3>
          <p>4/5 days present</p>
        </div>
        <div className="stat-card stat-card-blue">
          <h3>Upcoming Events</h3>
          <p>Storytime Friday</p>
        </div>
      </div>

      <div className="portal-content">
        <p>Select an option above to continue.</p>
      </div>
    </div>
  );
};

export default ParentHome;
