import React from 'react';
import '../../styles/Dashboard.css';
import '../../styles/DashboardCard.css';

const Dashboard = () => {
  return (
    <>
      <h2>Welcome to Yearwood's Preparatory SIMS</h2>
      <p>Quick overview for teachers and parents.</p>
      <div className="stat-cards">
        <div className="stat-card stat-card-green">
          <h3>Total Students</h3>
          <p>45</p>
        </div>
        <div className="stat-card stat-card-yellow">
          <h3>Today's Attendance</h3>
          <p>42 present</p>
        </div>
        <div className="stat-card stat-card-blue">
          <h3>Upcoming Events</h3>
          <p>Storytime Friday</p>
        </div>
      </div>
    </>
  );
};

export default Dashboard;