import React from "react";

export default function Dashboard() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to Yearwood’s Preparatory SIMS</h1>
      <p>Quick overview for teachers and parents.</p>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={{ flex: 1, backgroundColor: "#e8f5e9", padding: "20px", borderRadius: "8px" }}>
          <h2>Total Students</h2>
          <p>45</p>
        </div>
        <div style={{ flex: 1, backgroundColor: "#fff9c4", padding: "20px", borderRadius: "8px" }}>
          <h2>Today’s Attendance</h2>
          <p>42 present</p>
        </div>
        <div style={{ flex: 1, backgroundColor: "#bbdefb", padding: "20px", borderRadius: "8px" }}>
          <h2>Upcoming Events</h2>
          <p>Storytime Friday</p>
        </div>
      </div>
    </div>
  );
}
