import React, { useState } from "react";
import '../../styles/StaffNavbar.css';
import '../../styles/Global.css';
import BackToHome from '../../components/BackToHome';
<BackToHome />

export default function AddChild() {
  const [childName, setChildName] = useState("");
  const [dob, setDob] = useState("");
  const [parentName, setParentName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`New child registered: ${childName}, DOB: ${dob}, Parent: ${parentName}`);
    // Later: send data to backend or database
  };

  return (
    <div style={{ padding: "20px" }}>
    
      <h2>Register New Child</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px", maxWidth: "400px" }}>
        <input
          type="text"
          placeholder="Child's Full Name"
          value={childName}
          onChange={(e) => setChildName(e.target.value)}
          required
        />
        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Parent/Guardian Name"
          value={parentName}
          onChange={(e) => setParentName(e.target.value)}
          required
        />
        <button type="submit" style={{ padding: "10px", backgroundColor: "#4caf50", color: "white", border: "none", borderRadius: "4px" }}>
          Add Child
        </button>
      </form>
    </div>
  );
}
