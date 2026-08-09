import React, { useState } from 'react';
import '../../styles/Attendance.css';
import '../../styles/Table.css';
import BackToHome from '../../components/BackToHome';

const Attendance = () => {
  const [records, setRecords] = useState([]);

  const markAttendance = (childName, status) => {
    const newRecord = { childName, status, date: new Date().toLocaleDateString() };
    setRecords([...records, newRecord]);
  };

  return (
    <div>
      <BackToHome />
      <h3>Staff Attendance Management</h3>
      <table className="styled-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Name</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map((rec, idx) => (
            <tr key={idx}>
              <td>{rec.date}</td>
              <td>{rec.childName}</td>
              <td>{rec.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="attendance-actions">
        <button onClick={() => markAttendance("John Doe", "Present")}>Mark John Present</button>
        <button onClick={() => markAttendance("Jane Doe", "Absent")}>Mark Jane Absent</button>
      </div>
    </div>
  );
};

export default Attendance;
