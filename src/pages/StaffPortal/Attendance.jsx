import React, { useState } from 'react';
import '../../styles/Attendance.css';
import '../../styles/Table.css';
import '../../styles/StaffNavbar.css';
import BackToHome from '../../components/BackToHome';
<BackToHome />
const Attendance = () => {
  const [records, setRecords] = useState([]);

  const markAttendance = (childName, status) => {
    const newRecord = { childName, status, date: new Date().toLocaleDateString() };
    setRecords([...records, newRecord]);
  };

  return (
    <div>
      
      <h3>Staff Attendance Management</h3>
      <button onClick={() => markAttendance("John Doe", "Present")}>Mark John Present</button>
      <button onClick={() => markAttendance("Jane Doe", "Absent")}>Mark Jane Absent</button>

      <ul>
        {records.map((rec, idx) => (
          <li key={idx}>{rec.date} - {rec.childName}: {rec.status}</li>
        ))}
      </ul>
    </div>
  );
};

export default Attendance;
