import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProblemStatement from './components/ProblemStatement';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import AuthPage from './components/AuthPage';
import HowItWorksPage from './pages/HowItWorksPage';
import FeaturesNavbar from './components/FeaturesNavbar';
import AboutPage from './pages/AboutPage';
import { AuthProvider, useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return null; // Or a loading spinner
  if (!user) return <Navigate to="/login" />;
  
  return children;
};

const LandingPage = () => (
  <>
    <Navbar />
    <HeroSection />
    <ProblemStatement />
    <Features />
    <HowItWorks />
    <Footer />
  </>
);

const Dashboard = () => (
  <div className="dashboard-container" style={{ paddingTop: '100px' }}>
    <FeaturesNavbar />
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1 style={{ color: 'var(--primary-red)', fontSize: '3rem', fontWeight: '800' }}>Welcome to the Digital Courtroom</h1>
      <p style={{ color: 'var(--text-grey)', fontSize: '1.2rem', marginTop: '1rem' }}>Select a tool from the navigation bar above to begin.</p>
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          {/* Global Fixed Background */}
          <div className="dynamic-bg" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0 }}>
            <div className="orb orb-1"></div>
            <div className="orb orb-2"></div>
            <div className="orb orb-3"></div>
            <div className="grid-overlay"></div>
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/login" element={<AuthPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

