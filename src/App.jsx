import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProblemStatement from './components/ProblemStatement';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import AuthPage from './components/AuthPage';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  if (currentPage === 'auth') {
    return <AuthPage onNavigateBack={() => setCurrentPage('landing')} />;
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
        <Navbar onLoginClick={() => setCurrentPage('auth')} />
        <HeroSection />
        <ProblemStatement />
        <Features />
        <HowItWorks />
        <Footer />
      </div>
    </div>
  );
}

export default App;
