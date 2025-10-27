import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Herosection from "./components/Herosection";
import Section from "./components/Section";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Signup from "./components/Signup"; 

// Pages
import HealthChatbotPage from "./pages/HealthChatbotPage";
import BloodDonationPage from "./pages/BloodDonationPage";
import HealthScorePage from "./pages/HealthScorePage";
import DoctorPrescriptionPage from "./pages/DoctorPrescriptionPage"; // ✅ Prescription / Medicine Reminder page
import BloodBankDashboard from "./pages/BloodBankDashboard";
// Context
import { ChatProvider } from "./context/ChatContext";

// Wrappers to use useNavigate inside functional components
const LoginWrapper = () => {
  const navigate = useNavigate();
  return <Login onNavigateToSignup={() => navigate("/signup")} />;
};

const SignupWrapper = () => {
  const navigate = useNavigate();
  return <Signup onNavigateToLogin={() => navigate("/")} />;
};

// Home page layout
const Home = () => (
  <>
    <Navbar />
    <Herosection />
    <Section />
    <Footer />
  </>
);

const App = () => {
  return (
    <ChatProvider>
      <Router>
        <Routes>
          {/* Login and Signup */}
          <Route path="/" element={<LoginWrapper />} />
          <Route path="/signup" element={<SignupWrapper />} />

          {/* Home Page */}
          <Route path="/l" element={<Home />} />

          {/* AI Health Chatbot */}
          <Route path="/chatbot" element={<HealthChatbotPage />} />

          {/* Smart Blood Donation Platform */}
          <Route path="/blood-donation" element={<BloodDonationPage />} />

          {/* Gamified Health Score Dashboard */}
          <Route path="/health-score" element={<HealthScorePage />} />

          {/* Smart Medicine / Prescription Page */}
          <Route path="/prescription" element={<DoctorPrescriptionPage/>} />
           {/* Bloodbank Page */}
          <Route path="/bloodbank-dashboard" element={<BloodBankDashboard />} /> 

        </Routes>
      </Router>
    </ChatProvider>
  );
};

export default App;
