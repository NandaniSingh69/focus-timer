import { useState } from 'react';
import './AppCategory.css';

function AppCategory({ apps, onUpdateCategory }) {
  const [selectedApp, setSelectedApp] = useState(null);

  const categorizeApp = (appName, category) => {
    onUpdateCategory(appName, category);
    setSelectedApp(null);
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'productive':
        return '#4ade80';
      case 'distracting':
        return '#fb923c';
      default:
        return '#94a3b8';
    }
  };

  return (
    <div className="app-category-container">
      <h3 className="app-category-title">App Categories</h3>
      
      <div className="app-list">
        {apps.map((app) => (
          <div key={app._id} className="app-item">
            <div className="app-info">
              <div className="app-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                  <line x1="12" y1="18" x2="12.01" y2="18"></line>
                </svg>
              </div>
              <div className="app-details">
                <span className="app-name">{app.appName}</span>
                <span className="app-time">
                  {Math.floor(app.timeSpent / 60)}m {app.timeSpent % 60}s
                </span>
              </div>
            </div>

            <div className="app-category-selector">
              <span 
                className="category-badge"
                style={{ background: getCategoryColor(app.category) }}
              >
                {app.category}
              </span>
              <button
                onClick={() => setSelectedApp(app._id)}
                className="change-category-btn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>

              {selectedApp === app._id && (
                <div className="category-dropdown">
                  <button
                    onClick={() => categorizeApp(app.appName, 'productive')}
                    className="category-option productive"
                  >
                    <div className="category-dot productive"></div>
                    Productive
                  </button>
                  <button
                    onClick={() => categorizeApp(app.appName, 'distracting')}
                    className="category-option distracting"
                  >
                    <div className="category-dot distracting"></div>
                    Distracting
                  </button>
                  <button
                    onClick={() => categorizeApp(app.appName, 'others')}
                    className="category-option others"
                  >
                    <div className="category-dot others"></div>
                    Others
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AppCategory;
