import React, { useState } from 'react';
import '../../styles/ParentPortal.css';
import '../../styles/ParentNavbar.css';
import BackToHome from '../../components/BackToHome';

<BackToHome />

const ParentProgress = () => {
  const [progressNotes, setProgressNotes] = useState([
    "Learned how to count to 20",
    "Can spell and write their name",
    "Knows basic shapes and colors"
  ]);
  const [newNote, setNewNote] = useState("");

  const addNote = () => {
    if (newNote.trim()) {
      setProgressNotes([...progressNotes, newNote]);
      setNewNote("");
    }
  };

  return (
    <div>
     
      <h2>Child Progress</h2>
      <ul>
        {progressNotes.map((note, idx) => (
          <li key={idx}>{note}</li>
        ))}
      </ul>

      <div style={{ marginTop: "1rem" }}>
        <input
          type="text"
          placeholder="Add new progress note"
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
        />
        <button onClick={addNote}>Add Note</button>
      </div>
    </div>
  );
};

export default ParentProgress;
