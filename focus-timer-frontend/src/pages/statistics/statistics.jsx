import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Statistics.css';

function Statistics() {
  const [view, setView] = useState('daily'); // 'daily' or 'weekly'
  const [currentDate, setCurrentDate] = useState(new Date());
  const [stats, setStats] = useState(null);
  const [apps, setApps] = useState([]);

  useEffect(() => {
    fetchStats();
  }, [view, currentDate]);

  const fetchStats = async () => {
    try {
      const dateStr = currentDate.toISOString().split('T')[0];
      const response = await fetch(
        `http://localhost:5000/api/stats/${view}?date=${dateStr}`
      );
      const data = await response.json();
      setStats(data);

      // Fetch app stats
      const appResponse = await fetch(
        `http://localhost:5000/api/stats/apps?date=${dateStr}`
      );
      const appData = await appResponse.json();
      setApps(appData.apps || []);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const navigateDate = (direction) => {
    const newDate = new Date(currentDate);
    if (view === 'daily') {
      newDate.setDate(newDate.getDate() + direction);
    } else {
      newDate.setDate(newDate.getDate() + (direction * 7));
    }
    setCurrentDate(newDate);
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const getChartData = () => {
    if (!stats) return [];

    if (view === 'daily') {
      return [{
        name: 'Today',
        Productive: Math.floor(stats.productiveTime / 60),
        Distracting: Math.floor(stats.distractingTime / 60),
        Others: Math.floor(stats.othersTime / 60)
      }];
    } else {
      // Weekly view
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      return days.map((day, index) => {
        const dayData = Object.values(stats.dailyStats)[index] || {};
        return {
          name: day,
          Productive: Math.floor((dayData.productiveTime || 0) / 60),
          Distracting: Math.floor((dayData.distractingTime || 0) / 60),
          Others: Math.floor((dayData.othersTime || 0) / 60)
        };
      });
    }
  };

  if (!stats) {
    return <div className="stats-loading">Loading statistics...</div>;
  }

  const totalMinutes = view === 'daily' 
    ? Math.floor(stats.totalFocusTime / 60)
    : Object.values(stats.dailyStats).reduce((sum, day) => sum + Math.floor(day.totalFocusTime / 60), 0);

  return (
    <div className="statistics-container">
      <div className="stats-header">
        <button onClick={() => window.history.back()} className="back-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        <h1>Usage Stats</h1>
        <button className="help-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
        </button>
      </div>

      <div className="view-toggle">
        <button 
          className={view === 'daily' ? 'active' : ''}
          onClick={() => setView('daily')}
        >
          Daily
        </button>
        <button 
          className={view === 'weekly' ? 'active' : ''}
          onClick={() => setView('weekly')}
        >
          Weekly
        </button>
      </div>

      <div className="date-navigation">
        <button onClick={() => navigateDate(-1)} className="nav-arrow">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <h2 className="current-period">
          {view === 'daily' 
            ? currentDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
            : 'This Week'}
        </h2>
        <button onClick={() => navigateDate(1)} className="nav-arrow">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>

      <div className="category-filter">
        <button className="filter-btn active">All apps</button>
        <button className="filter-btn">Distracting</button>
        <button className="filter-btn">Productive</button>
        <button className="filter-btn">Others</button>
      </div>

      <div className="total-time">
        <h3>{totalMinutes}m</h3>
        <p>Today - {currentDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={getChartData()}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip 
              contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }}
              labelStyle={{ color: '#fff' }}
            />
            <Bar dataKey="Distracting" stackId="a" fill="#fb923c" />
            <Bar dataKey="Productive" stackId="a" fill="#4ade80" />
            <Bar dataKey="Others" stackId="a" fill="#94a3b8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="time-breakdown-stats">
        <div className="breakdown-stat">
          <div className="stat-dot distracting"></div>
          <span className="stat-time">{Math.floor((stats.distractingTime || 0) / 60)}m</span>
          <span className="stat-label">Distracting</span>
        </div>
        <div className="breakdown-stat">
          <div className="stat-dot productive"></div>
          <span className="stat-time">{Math.floor((stats.productiveTime || 0) / 60)}m</span>
          <span className="stat-label">Productive</span>
        </div>
        <div className="breakdown-stat">
          <div className="stat-dot others"></div>
          <span className="stat-time">{Math.floor((stats.othersTime || 0) / 60)}m</span>
          <span className="stat-label">Others</span>
        </div>
      </div>

      <div className="app-list-stats">
        {apps.map((app, index) => (
          <div key={index} className="app-stat-item">
            <div className="app-stat-left">
              <div className="app-icon-small">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                </svg>
              </div>
              <div className="app-stat-info">
                <span className="app-stat-name">{app.name}</span>
                <span className={`app-stat-category ${app.category}`}>
                  <div className={`category-dot-small ${app.category}`}></div>
                  {app.category}
                </span>
              </div>
            </div>
            <span className="app-stat-time">{Math.floor(app.totalTime / 60)}m</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Statistics;
