import React, { useState } from "react";
import '../../styles/ParentPortal.css';
import '../../styles/ParentNavbar.css';
import BackToHome from '../../components/BackToHome';

<BackToHome />

export default function ParentSettings() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notifications, setNotifications] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Settings updated:\nEmail: ${email}\nPassword: ${password}\nNotifications: ${notifications}`);
  
  };

  return (
    <div style={{ padding: "20px" }}>
    
      <h2>Parent Portal Settings</h2>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          maxWidth: "400px",
        }}
      >
        <input
          type="email"
          placeholder="Update Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Update Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
          />
          Enable Notifications
        </label>

        <button
          type="submit"
          style={{
            padding: "10px",
            backgroundColor: "#4caf50",
            color: "white",
            border: "none",
            borderRadius: "4px",
          }}
        >
          Save Settings
        </button>
      </form>
    </div>
  );
}
