import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProblemStatement from './components/ProblemStatement';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import TechStack from './components/TechStack';
import Metrics from './components/Metrics';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <HeroSection />
      <ProblemStatement />
      <Features />
      <HowItWorks />
      <TechStack />
      <Metrics />
      <Footer />
    </div>
  );
}

export default App;
