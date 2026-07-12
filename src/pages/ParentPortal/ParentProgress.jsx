import React from "react";

export default function ParentProgress() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Child Progress</h2>
      <p>Here you can view your child’s developmental milestones and classroom activities.</p>

      <h3>Recent Activities</h3>
      <ul>
        <li>🎨 Painted a rainbow in art class</li>
        <li>📚 Enjoyed storytime about animals</li>
        <li>🎶 Learned a new nursery rhyme</li>
      </ul>

      <h3>Teacher Notes</h3>
      <p>“Your child is showing great enthusiasm in group play and is improving in sharing toys with classmates.”</p>
    </div>
  );
}
