import React from 'react';
import './FeaturesNavbar.css';

const FeaturesNavbar = () => {
  const features = [
    { name: 'Summariser', href: '#summariser' },
    { name: 'Precedent Finder', href: '#precedent' },
    { name: 'Draft Generator', href: '#draft' },
    { name: 'Scheduler', href: '#scheduler' },
    { name: 'Virtual Hearing', href: '#virtual' },
  ];

  return (
    <div className="features-nav-container">
      <nav className="features-capsule">
        {features.map((feature) => (
          <a key={feature.name} href={feature.href} className="feature-link">
            {feature.name}
          </a>
        ))}
      </nav>
    </div>
  );
};

export default FeaturesNavbar;
