import React, { useState } from "react";
import '../../styles/Settings.css';
import '../../styles/StaffNavbar.css';
import BackToHome from '../../components/BackToHome';
<BackToHome />

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [manageStudents, setManageStudents] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Settings</h1>
      <p>Manage your preferences and preschool administration.</p>

      <div style={{ marginTop: "20px" }}>
        <label>
          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
          />
          Enable Notifications
        </label>
      </div>

      <div style={{ marginTop: "20px" }}>
        <label>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
          Dark Mode
        </label>
      </div>

      <div style={{ marginTop: "20px" }}>
        <label>
          <input
            type="checkbox"
            checked={manageStudents}
            onChange={() => setManageStudents(!manageStudents)}
          />
          Allow Teachers to Add Students
        </label>
      </div>
    </div>
  );
}
