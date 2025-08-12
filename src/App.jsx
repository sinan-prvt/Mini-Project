import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import MonthlySummary from "./Montly";
import Footer from "./Specials/Footer";
import Profile from "./Specials/Profile";
import HelpCenter from "./Specials/Help";
import PrivacyPolicy from "./Specials/Privacy";
import TermsOfService from "./Specials/Terms";
import ScrollToTop from "./Specials/Scroll";
import DataExport from "./Specials/Data";

function AppRoutes() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/monthly" element={<MonthlySummary />} />
        <Route path="/footer" element={<Footer />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/help-center" element={<HelpCenter />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/data-export" element={<DataExport />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppRoutes />
    </Router>
  );
}
