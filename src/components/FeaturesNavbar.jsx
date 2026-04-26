import React, { useState } from 'react';
import { User, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ProfileOverlay from './ProfileOverlay';
import './FeaturesNavbar.css';

const FeaturesNavbar = ({ onSelectFeature, activeFeature }) => {
  const { user } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const features = [
    { id: 'summariser', name: 'Summariser' },
    { id: 'precedent', name: 'Precedent Finder' },
    { id: 'draft', name: 'Draft Generator' },
    { id: 'scheduler', name: 'Scheduler' },
    { id: 'virtual', name: 'Virtual Hearing' },
  ];

  return (
    <div className="features-nav-container">
      <nav className="features-capsule">
        <div className="nav-group main-features">
          {features.map((feature) => (
            <button 
              key={feature.id} 
              onClick={() => onSelectFeature(feature.id)} 
              className={`feature-link ${activeFeature === feature.id ? 'active' : ''}`}
            >
              {feature.name}
            </button>
          ))}
        </div>
        
        <div className="nav-divider" />

        <div className="nav-group user-actions">
          <button className="action-icon-btn">
            <Bell size={20} />
            <span className="action-badge" />
          </button>
          <button className="profile-toggle-btn" onClick={() => setIsProfileOpen(true)}>
            {user?.photoURL ? (
              <img src={user.photoURL} alt="User" className="nav-avatar" />
            ) : (
              <User size={20} />
            )}
          </button>
        </div>
      </nav>

      <ProfileOverlay 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)} 
        user={user} 
      />
    </div>
  );
};

export default FeaturesNavbar;
