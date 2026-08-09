import React, { useState } from 'react';
import '../../styles/ParentPortal.css';

const ParentProgress = () => {
  const [progressNotes] = useState([
    "Learned how to count to 20",
    "Can spell and write their name",
    "Knows basic shapes and colors"
  ]);

  return (
    <>
      <h2>Child Progress</h2>
      <p>Progress notes are added by staff and shown here for your reference.</p>
      <ul>
        {progressNotes.map((note, idx) => (
          <li key={idx}>{note}</li>
        ))}
      </ul>
    </>
  );
};

export default ParentProgress;