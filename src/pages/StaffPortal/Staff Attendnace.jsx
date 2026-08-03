import React, { useState } from 'react';
import BackToHome from '../../components/BackToHome';
<BackToHome />

const StaffAttendance = () => {
  const [records, setRecords] = useState([]);
  const [staffName, setStaffName] = useState("");
  const [status, setStatus] = useState("Present");

  const markAttendance = () => {
    if (!staffName.trim()) return;

    const newRecord = {
      staffName,
      status,
      date: new Date().toLocaleDateString()
    };

    // Later: POST to backend (/staff/staff-attendance)
    setRecords([...records, newRecord]);
    setStaffName("");
    setStatus("Present");
  };

  return (
    <div>
      <h2>Staff Attendance</h2>
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Staff Member Name"
          value={staffName}
          onChange={(e) => setStaffName(e.target.value)}
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
          <option value="Late">Late</option>
        </select>
        <button onClick={markAttendance}>Mark Attendance</button>
      </div>

      <h3>Staff Attendance Records</h3>
      <ul>
        {records.map((rec, idx) => (
          <li key={idx}>
            {rec.date} - {rec.staffName}: {rec.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StaffAttendance;
