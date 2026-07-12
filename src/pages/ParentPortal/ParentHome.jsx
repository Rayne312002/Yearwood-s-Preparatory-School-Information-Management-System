import React from "react";

export default function ParentHome() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Parent Portal</h2>
      <p>Welcome! Here you can view your child’s progress and school announcements.</p>

      <h3>Announcements</h3>
      <ul>
        <li>🎉 Storytime Friday at 10 AM</li>
        <li>📸 Picture Day next Monday</li>
      </ul>
    </div>
  );
}
