import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Homepage
import YearwoodPrepHome from '../pages/YearwoodPrepHome';

// Parent Portal pages
import ParentLogin from '../pages/ParentPortal/ParentLogin';
import ParentSignup from '../pages/ParentPortal/ParentSignup';
import ParentForgotPassword from '../pages/ParentPortal/ParentForgotPassword';
import ParentHome from '../pages/ParentPortal/ParentHome';
import ParentProgress from '../pages/ParentPortal/ParentProgress';
import ParentSettings from '../pages/ParentPortal/ParentSettings';

// Staff Portal pages
import StaffLogin from '../pages/StaffPortal/StaffLogin';
import StaffSignup from '../pages/StaffPortal/StaffSignup';
import StaffForgotPassword from '../pages/StaffPortal/StaffForgotPassword';
import Dashboard from '../pages/StaffPortal/Dashboard';
import Attendance from '../pages/StaffPortal/Attendance';
import Reports from '../pages/StaffPortal/Reports';
import Settings from '../pages/StaffPortal/Settings';
import AddChild from '../pages/StaffPortal/AddChild';
import Daycare from '../pages/StaffPortal/Daycare';

function AppRoutes() {
  return (
    <Router>
      <Routes>
        {/* Default route */}
        <Route path="/" element={<YearwoodPrepHome />} />

        {/* Parent Portal Routes */}
        <Route path="/parent/login" element={<ParentLogin />} />
        <Route path="/parent/signup" element={<ParentSignup />} />
        <Route path="/parent/forgot-password" element={<ParentForgotPassword />} />
        <Route path="/parent/home" element={<ParentHome />} />
        <Route path="/parent/progress" element={<ParentProgress />} />
        <Route path="/parent/settings" element={<ParentSettings />} />

        {/* Staff Portal Routes */}
        <Route path="/staff/login" element={<StaffLogin />} />
        <Route path="/staff/signup" element={<StaffSignup />} />
        <Route path="/staff/forgot-password" element={<StaffForgotPassword />} />
        <Route path="/staff/dashboard" element={<Dashboard />} />
        <Route path="/staff/attendance" element={<Attendance />} />
        <Route path="/staff/reports" element={<Reports />} />
        <Route path="/staff/settings" element={<Settings />} />
        <Route path="/staff/add-child" element={<AddChild />} />
        <Route path="/staff/daycare" element={<Daycare />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;