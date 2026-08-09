import React from 'react';
import '../../styles/Attendance.css';
import '../../styles/Table.css';
import BackToHome from '../../components/BackToHome';

const Reports = () => {
  const records = [
    { date: new Date().toLocaleDateString(), childName: 'John Doe', status: 'Present' },
    { date: new Date().toLocaleDateString(), childName: 'Jane Doe', status: 'Absent' },
  ];

  const exportToCSV = () => {
    const headers = ['Date', 'Name', 'Status'];
    const rows = records.map(r => [r.date, r.childName, r.status]);
    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'attendance_report.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <BackToHome />
      <h3>Attendance Reports</h3>
      <button onClick={exportToCSV}>Export as CSV</button>
      <table className="custom-table">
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
    </div>
  );
};

export default Reports;
