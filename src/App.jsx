// App.jsx — Routes with lazy loading, role-based layouts, and protected routes
import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Toast } from './components/Toast';
import { LoadingSpinner } from './components/LoadingSpinner';

// Layouts (lazy loaded)
const AdminLayout = lazy(() => import('./components/AdminLayout'));
const CustomerLayout = lazy(() => import('./components/CustomerLayout'));

// Auth Pages (lazy loaded)
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Admin Pages (lazy loaded)
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const MemberList = lazy(() => import('./pages/admin/MemberList'));
const MemberDetail = lazy(() => import('./pages/admin/MemberDetail'));
const MembershipPlans = lazy(() => import('./pages/admin/MembershipPlans'));
const AttendanceTracker = lazy(() => import('./pages/admin/AttendanceTracker'));
const AdminDietPlans = lazy(() => import('./pages/admin/DietPlans'));
const FitnessTracker = lazy(() => import('./pages/admin/FitnessTracker'));
const ProgressChart = lazy(() => import('./pages/admin/ProgressChart'));
const ManageShop = lazy(() => import('./pages/admin/ManageShop'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));

// Customer Pages (lazy loaded)
const CustomerDashboard = lazy(() => import('./pages/customer/CustomerDashboard'));
const MyProfile = lazy(() => import('./pages/customer/MyProfile'));
const MyAttendance = lazy(() => import('./pages/customer/MyAttendance'));
const MyPlan = lazy(() => import('./pages/customer/MyPlan'));
const CustomerDiet = lazy(() => import('./pages/customer/CustomerDiet'));
const MyFitness = lazy(() => import('./pages/customer/MyFitness'));
const Shop = lazy(() => import('./pages/customer/Shop'));
const Cart = lazy(() => import('./pages/customer/Cart'));
const Contact = lazy(() => import('./pages/customer/Contact'));
const CustomerSettings = lazy(() => import('./pages/customer/CustomerSettings'));

import './App.css';

// Redirect root based on auth state
function RootRedirect() {
  const { isAuthenticated, role } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (role === 'admin') return <Navigate to="/admin" replace />;
  return <Navigate to="/app" replace />;
}

function App() {
  return (
    <>
      <Toast />
      <Suspense fallback={<LoadingSpinner message="Loading page..." />}>
        <Routes>
        {/* Public Routes */}
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes — Protected */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="members" element={<MemberList />} />
          <Route path="members/:id" element={<MemberDetail />} />
          <Route path="plans" element={<MembershipPlans />} />
          <Route path="attendance" element={<AttendanceTracker />} />
          <Route path="diet" element={<AdminDietPlans />} />
          <Route path="diet/:type" element={<AdminDietPlans />} />
          <Route path="fitness" element={<FitnessTracker />}>
            <Route path="progress" element={<ProgressChart />} />
          </Route>
          <Route path="shop" element={<ManageShop />} />
          <Route path="orders" element={<ManageShop />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* Customer Routes — Protected */}
        <Route
          path="/app"
          element={
            <ProtectedRoute allowedRole="customer">
              <CustomerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<CustomerDashboard />} />
          <Route path="profile" element={<MyProfile />} />
          <Route path="attendance" element={<MyAttendance />} />
          <Route path="plan" element={<MyPlan />} />
          <Route path="diet" element={<CustomerDiet />} />
          <Route path="diet/:type" element={<CustomerDiet />} />
          <Route path="fitness" element={<MyFitness />} />
          <Route path="shop" element={<Shop />} />
          <Route path="shop/cart" element={<Cart />} />
          <Route path="contact" element={<Contact />} />
          <Route path="settings" element={<CustomerSettings />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
