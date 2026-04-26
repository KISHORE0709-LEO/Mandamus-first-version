import React from 'react';
import { User, Bell, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';
import './FeaturesNavbar.css';

const FeaturesNavbar = ({ onSelectFeature, activeFeature }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const features = [
    { id: 'summariser', name: 'Summariser' },
    { id: 'precedent', name: 'Precedent Finder' },
    { id: 'draft', name: 'Draft Generator' },
    { id: 'scheduler', name: 'Scheduler' },
    { id: 'virtual', name: 'Virtual Hearing' },
  ];

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  return (
    <div className="features-nav-container">
      <nav className="features-capsule">
        {/* Left: Feature links */}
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

        {/* Right: User actions */}
        <div className="nav-group user-actions">
          <div className="nav-divider" />

          <button className="action-icon-btn" title="Notifications">
            <Bell size={20} />
            <span className="action-badge" />
          </button>

          <button
            className={`profile-toggle-btn ${activeFeature === 'profile' ? 'active' : ''}`}
            onClick={() => onSelectFeature('profile')}
            title="Profile"
          >
            {user?.photoURL ? (
              <img src={user.photoURL} alt="User" className="nav-avatar" />
            ) : (
              <User size={20} />
            )}
          </button>

          <button className="logout-btn" onClick={handleLogout} title="Logout">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default FeaturesNavbar;
