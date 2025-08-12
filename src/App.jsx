import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Home from "./Home";
import { AuthProvider, useAuth } from "./Context/AuthContext";
import MonthlySummary from "./Montly";
import Login from "./Login/Login";
import Register from "./Login/Register";
import ForgotPassword from "./Specials/ForgotPassWord";
import Footer from "./Specials/Footer";
import Profile from "./Specials/Profile";
import HelpCenter from "./Specials/Help";
import PrivacyPolicy from "./Specials/Privacy";
import TermsOfService from "./Specials/Terms";
import ScrollToTop from "./Specials/Scroll";
import DataExport from "./Specials/Data";

function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" />;
}

function AppRoutes() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  return (
    <div>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/footer" element={<Footer />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/help-center" element={<HelpCenter />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-of-service" element={<TermsOfService />} />
      <Route path="/data-export" element={<DataExport />} />
      <Route 
        path="/" 
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/monthly" 
        element={
          <ProtectedRoute>
            <MonthlySummary />
          </ProtectedRoute>
        } 
      />
    </Routes>
    {currentUser && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}