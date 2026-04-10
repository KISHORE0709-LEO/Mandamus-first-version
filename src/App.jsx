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
      <Navbar onLoginClick={() => setCurrentPage('auth')} />
      <HeroSection />
      <div className="dynamic-flow-wrapper">
        <div className="flow-background"></div>
        <ProblemStatement />
        <Features />
        <HowItWorks />
      </div>
      <Footer />
    </div>
  );
}

export default App;
