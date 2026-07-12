import React, { useState } from "react";

export default function Attendance() {
  // Example student list
  const [students, setStudents] = useState([
    { id: 1, name: "John Doe", present: true },
    { id: 2, name: "Jane Smith", present: false },
    { id: 3, name: "Sam Brown", present: true },
  ]);

  // Toggle attendance
  const toggleAttendance = (id) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id ? { ...student, present: !student.present } : student
      )
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Attendance</h1>
      <p>Track and manage student attendance records here.</p>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map((student) => (
          <li
            key={student.id}
            style={{
              marginBottom: "10px",
              padding: "10px",
              backgroundColor: student.present ? "#e8f5e9" : "#ffcdd2",
              borderRadius: "6px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>{student.name}</span>
            <button onClick={() => toggleAttendance(student.id)}>
              {student.present ? "Present ✅" : "Absent ❌"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
