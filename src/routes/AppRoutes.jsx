import { Routes, Route, Navigate } from "react-router-dom";

// Public Pages
import LoginPage from "../pages/LoginPage";
import Dashboard from "../pages/Dashboard";
import RoomList from "../pages/RoomList";
import Booking from "../pages/Booking";
import MainLayout from "../layouts/MainLayout";
import RoomDetail from "../pages/RoomDetail";
import History from "../pages/History";
import Profile from "../pages/Profile";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminRoom from "../pages/admin/AdminRoom";
import AdminApproval from "../pages/admin/AdminApproval";

const AppRoutes = () => {
  return (
    <Routes>
      {/* 1. Route Public */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />

      {/* 2. Route Protected (Pakai Sidebar) */}
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/rooms" element={<RoomList />} />
        <Route path="/rooms/:id" element={<RoomDetail />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/history" element={<History />} />
        <Route path="/profile" element={<Profile />} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/rooms" element={<AdminRoom />} />
        <Route path="/admin/approvals" element={<AdminApproval />} />
      </Route>

      {/* 3. Route 404 */}
      <Route path="*" element={<div className="text-center mt-20 text-white">404 Not Found</div>} />
    </Routes>
  );
};

export default AppRoutes;