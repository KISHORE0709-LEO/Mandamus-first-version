import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProblemStatement from './components/ProblemStatement';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import AuthPage from './components/AuthPage';
import AboutUs from './components/AboutUs';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (currentPage === 'auth') {
    return <AuthPage onNavigateBack={() => setCurrentPage('landing')} onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="app-container">
      {/* Global Fixed Background (from HeroSection styles) */}
      <div className="dynamic-bg" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0 }}>
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
        <div className="grid-overlay"></div>
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar onLoginClick={() => setCurrentPage('auth')} isLoggedIn={isLoggedIn} />
        <HeroSection />
        <ProblemStatement />
        <Features />
        <HowItWorks />
        <AboutUs />
        <Footer />
      </div>
    </div>
  );
}

export default App;
