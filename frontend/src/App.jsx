import React from 'react';
// import LandingPage from './pages/landing';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Layout from './components/Layout';
import PrivacyPolicy from './pages/PrivacyPolicy';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import Employees from './pages/admin/Employees';
import Attendance from './pages/admin/Attendance';
import LiveMonitor from './pages/admin/LiveMonitor';
import Payroll from './pages/admin/Payroll';
import Reports from './pages/admin/Reports';
import Invoices from './pages/admin/Invoices';
import Settings from './pages/admin/Settings';
import Guide from './pages/admin/Guide';
// Employee Pages
import EmployeeDashboard from './pages/employee/EmployeeDashboard';
import MyAttendance from './pages/employee/MyAttendance';
import MySalary from './pages/employee/MySalary';
import FaceAttendance from './pages/employee/FaceAttendance';

// Face Admin
import FaceRegistration from './pages/admin/FaceRegistration';

// Shared Pages
import Profile from './pages/shared/Profile';

// SuperAdmin Pages
import SADashboard from './pages/superadmin/Dashboard';
import SACompanies from './pages/superadmin/Companies';
import SARequests from './pages/superadmin/Requests';
import SABilling from './pages/superadmin/Billing';
import SAAnalytics from './pages/superadmin/Analytics';
import SASettings from './pages/superadmin/Settings';

import { AuthProvider } from './context/AuthContext';

import ErrorBoundary from './components/ErrorBoundary';

import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><Layout type="admin"><AdminDashboard /></Layout></ProtectedRoute>} />
            <Route path="/admin/employees" element={<ProtectedRoute allowedRoles={['admin']}><Layout type="admin"><Employees /></Layout></ProtectedRoute>} />
            <Route path="/admin/attendance" element={<ProtectedRoute allowedRoles={['admin']}><Layout type="admin"><Attendance /></Layout></ProtectedRoute>} />
            <Route path="/admin/live" element={<ProtectedRoute allowedRoles={['admin']}><Layout type="admin"><LiveMonitor /></Layout></ProtectedRoute>} />
            <Route path="/admin/payroll" element={<ProtectedRoute allowedRoles={['admin']}><Layout type="admin"><Payroll /></Layout></ProtectedRoute>} />
            <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={['admin']}><Layout type="admin"><Reports /></Layout></ProtectedRoute>} />
            <Route path="/admin/invoices" element={<ProtectedRoute allowedRoles={['admin']}><Layout type="admin"><Invoices /></Layout></ProtectedRoute>} />
            <Route path="/admin/guide" element={<ProtectedRoute allowedRoles={['admin']}><Layout type="admin"><Guide /></Layout></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={['admin']}><Layout type="admin"><Settings /></Layout></ProtectedRoute>} />
            <Route path="/admin/profile" element={<ProtectedRoute allowedRoles={['admin']}><Layout type="admin"><Profile type="admin" /></Layout></ProtectedRoute>} />
            <Route path="/admin/face-registration" element={<ProtectedRoute allowedRoles={['admin']}><Layout type="admin"><FaceRegistration /></Layout></ProtectedRoute>} />

            {/* Employee Routes */}
            <Route path="/employee" element={<ProtectedRoute allowedRoles={['employee']}><Layout type="employee"><EmployeeDashboard /></Layout></ProtectedRoute>} />
            <Route path="/employee/attendance" element={<ProtectedRoute allowedRoles={['employee']}><Layout type="employee"><MyAttendance /></Layout></ProtectedRoute>} />
            <Route path="/employee/face-attendance" element={<ProtectedRoute allowedRoles={['employee']}><Layout type="employee"><FaceAttendance /></Layout></ProtectedRoute>} />
            <Route path="/employee/salary" element={<ProtectedRoute allowedRoles={['employee']}><Layout type="employee"><MySalary /></Layout></ProtectedRoute>} />
            <Route path="/employee/reports" element={<ProtectedRoute allowedRoles={['employee']}><Layout type="employee"><Reports /></Layout></ProtectedRoute>} />
            <Route path="/employee/profile" element={<ProtectedRoute allowedRoles={['employee']}><Layout type="employee"><Profile type="employee" /></Layout></ProtectedRoute>} />

            {/* SuperAdmin Routes */}
            <Route path="/superadmin" element={<ProtectedRoute allowedRoles={['superadmin']}><Layout type="superadmin"><SADashboard /></Layout></ProtectedRoute>} />
            <Route path="/superadmin/companies" element={<ProtectedRoute allowedRoles={['superadmin']}><Layout type="superadmin"><SACompanies /></Layout></ProtectedRoute>} />
            <Route path="/superadmin/requests" element={<ProtectedRoute allowedRoles={['superadmin']}><Layout type="superadmin"><SARequests /></Layout></ProtectedRoute>} />
            <Route path="/superadmin/billing" element={<ProtectedRoute allowedRoles={['superadmin']}><Layout type="superadmin"><SABilling /></Layout></ProtectedRoute>} />
            <Route path="/superadmin/analytics" element={<ProtectedRoute allowedRoles={['superadmin']}><Layout type="superadmin"><SAAnalytics /></Layout></ProtectedRoute>} />
            <Route path="/superadmin/settings" element={<ProtectedRoute allowedRoles={['superadmin']}><Layout type="superadmin"><SASettings /></Layout></ProtectedRoute>} />
            <Route path="/superadmin/profile" element={<ProtectedRoute allowedRoles={['superadmin']}><Layout type="superadmin"><Profile type="superadmin" /></Layout></ProtectedRoute>} />

            {/* Default Redirect */}
            {/* <Route path="/" element={<LandingPage />} /> */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
