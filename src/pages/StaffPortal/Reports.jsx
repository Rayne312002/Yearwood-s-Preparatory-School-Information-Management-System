import React, { useState } from 'react';
import '../../styles/Reports.css';
import '../../styles/Table.css';
import '../../styles/StaffNavbar.css';
import BackToHome from '../../components/BackToHome';
<BackToHome />

const Reports = () => {
  const [reports, setReports] = useState([
    { title: "Attendance Report - July", status: "Complete" },
    { title: "Developmental Progress Report - Term 1", status: "Pending" }
  ]);

  return (
    <div>
  
      <h2>Staff Reports</h2>
      <ul>
        {reports.map((report, idx) => (
          <li key={idx}>{report.title} - {report.status}</li>
        ))}
      </ul>
    </div>
  );
};

export default Reports;
