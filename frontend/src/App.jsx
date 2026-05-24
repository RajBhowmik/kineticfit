import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./hooks/useAuth.jsx";
import SmoothScrollProvider from "./components/SmoothScrollProvider.jsx";
import ScrollProgressBar from "./components/ScrollProgressBar.jsx";
import CursorTrail from "./components/CursorTrail.jsx";
import Skeleton from "./components/Skeleton.jsx";

import LandingPage from "./pages/LandingPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import MotionSessionsPage from "./pages/MotionSessionsPage.jsx";
import TrainingPage from "./pages/TrainingPage.jsx";
import RecoveryPage from "./pages/RecoveryPage.jsx";
import TeamsPage from "./pages/TeamsPage.jsx";
import GearPage from "./pages/GearPage.jsx";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "linear-gradient(180deg, #fef7f0, #fdf0e6)" }}>
        <Skeleton variant="card" w="320px" h="200px" />
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
      <Route path="/motion" element={<ProtectedRoute><MotionSessionsPage /></ProtectedRoute>} />
      <Route path="/training" element={<ProtectedRoute><TrainingPage /></ProtectedRoute>} />
      <Route path="/recovery" element={<ProtectedRoute><RecoveryPage /></ProtectedRoute>} />
      <Route path="/teams" element={<ProtectedRoute><TeamsPage /></ProtectedRoute>} />
      <Route path="/gear" element={<ProtectedRoute><GearPage /></ProtectedRoute>} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SmoothScrollProvider>
          <ScrollProgressBar />
          <CursorTrail />
          <AppRoutes />
        </SmoothScrollProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}