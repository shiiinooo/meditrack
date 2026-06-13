import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { StaffLayout } from "@/components/layout/StaffLayout";
import LoginPage from "@/pages/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import Departments from "@/pages/admin/Departments";
import AdminRooms from "@/pages/admin/Rooms";
import AdminBeds from "@/pages/admin/Beds";
import AdminAdmissions from "@/pages/admin/Admissions";
import AdminDevices from "@/pages/admin/Devices";
import Users from "@/pages/admin/Users";
import StaffDashboard from "@/pages/staff/Dashboard";
import StaffRooms from "@/pages/staff/Rooms";
import StaffBeds from "@/pages/staff/Beds";
import StaffAdmissions from "@/pages/staff/Admissions";
import StaffDevices from "@/pages/staff/Devices";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="ADMIN">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="departments" element={<Departments />} />
            <Route path="rooms" element={<AdminRooms />} />
            <Route path="beds" element={<AdminBeds />} />
            <Route path="admissions" element={<AdminAdmissions />} />
            <Route path="devices" element={<AdminDevices />} />
            <Route path="users" element={<Users />} />
          </Route>

          <Route
            path="/staff"
            element={
              <ProtectedRoute requiredRole="STAFF">
                <StaffLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<StaffDashboard />} />
            <Route path="rooms" element={<StaffRooms />} />
            <Route path="beds" element={<StaffBeds />} />
            <Route path="admissions" element={<StaffAdmissions />} />
            <Route path="devices" element={<StaffDevices />} />
          </Route>

          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
