import React from "react";

export default function Reports() {
  const reports = [
    { id: 1, name: "John Doe", milestone: "Recognizes colors", status: "Achieved", note: "Enjoys painting activities." },
    { id: 2, name: "Jane Smith", milestone: "Can count to 10", status: "In Progress", note: "Practices counting blocks daily." },
    { id: 3, name: "Sam Brown", milestone: "Shares toys with peers", status: "Achieved", note: "Very cooperative during playtime." },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Reports</h1>
      <p>View developmental milestones and teacher notes.</p>

      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
        <thead>
          <tr style={{ backgroundColor: "#ffe0b2" }}>
            <th style={{ padding: "10px", border: "1px solid #ccc" }}>Student</th>
            <th style={{ padding: "10px", border: "1px solid #ccc" }}>Milestone</th>
            <th style={{ padding: "10px", border: "1px solid #ccc" }}>Status</th>
            <th style={{ padding: "10px", border: "1px solid #ccc" }}>Teacher Note</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => (
            <tr key={report.id}>
              <td style={{ padding: "10px", border: "1px solid #ccc" }}>{report.name}</td>
              <td style={{ padding: "10px", border: "1px solid #ccc" }}>{report.milestone}</td>
              <td
                style={{
                  padding: "10px",
                  border: "1px solid #ccc",
                  backgroundColor: report.status === "Achieved" ? "#c8e6c9" : "#fff9c4",
                }}
              >
                {report.status}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ccc" }}>{report.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
