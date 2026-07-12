import { Routes, Route } from "react-router-dom";
import YearwoodPrepHome from "../pages/YearwoodPrepHome";

// Parent login + portal
import ParentLogin from "../pages/ParentPortal/ParentLogin";
import ParentHome from "../pages/ParentPortal/ParentHome";
import ParentProgress from "../pages/ParentPortal/ParentProgress";
import ParentSettings from "../pages/ParentPortal/ParentSettings";
import ParentNavbar from "../components/ParentNavbar";

// Staff login + portal
import StaffLogin from "../pages/StaffPortal/StaffLogin";
import Dashboard from "../pages/StaffPortal/Dashboard";
import Attendance from "../pages/StaffPortal/Attendance";
import Reports from "../pages/StaffPortal/Reports";
import Settings from "../pages/StaffPortal/Settings";
import AddChild from "../pages/StaffPortal/AddChild";
import StaffNavbar from "../components/StaffNavbar";

export default function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<YearwoodPrepHome />} />

      {/* Parent Login */}
      <Route path="/parent-login" element={<ParentLogin />} />

      {/* Parent Portal */}
      <Route
        path="/parent-portal/home"
        element={
          <>
            <ParentNavbar />
            <ParentHome />
          </>
        }
      />

      <Route
        path="/parent-portal/progress"
        element={
          <>
            <ParentNavbar />
            <ParentProgress />
          </>
        }
      />

      <Route
        path="/parent-portal/settings"
        element={
          <>
            <ParentNavbar />
            <ParentSettings />
          </>
        }
      />

      {/* Staff Login */}
      <Route path="/staff-login" element={<StaffLogin />} />

      {/* Staff Portal */}
      <Route
        path="/dashboard"
        element={
          <>
            <StaffNavbar />
            <Dashboard />
          </>
        }
      />

      <Route
        path="/attendance"
        element={
          <>
            <StaffNavbar />
            <Attendance />
          </>
        }
      />

      <Route
        path="/reports"
        element={
          <>
            <StaffNavbar />
            <Reports />
          </>
        }
      />

      <Route
        path="/settings"
        element={
          <>
            <StaffNavbar />
            <Settings />
          </>
        }
      />

      <Route
        path="/add-child"
        element={
          <>
            <StaffNavbar />
            <AddChild />
          </>
        }
      />

    </Routes>
  );
}