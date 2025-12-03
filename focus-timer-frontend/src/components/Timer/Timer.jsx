import { useState, useEffect, useRef } from 'react';
import { formatTime } from '../../utils/timeFormat';
import { sessionAPI } from '../../services/api';
import SessionModal from '../SessionModal/SessionModal';
import './Timer.css';

function Timer() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentSessionData, setCurrentSessionData] = useState(null);
  
  // Add these NEW states for real-time stats
  const [todayUsageTime, setTodayUsageTime] = useState(0); // in seconds
  const [todayFocusTime, setTodayFocusTime] = useState(0); // in seconds
  
  const intervalRef = useRef(null);
  
  // ... rest of your code


  // Calculate total seconds for progress
  const totalSeconds = 25 * 60;
  const currentSeconds = minutes * 60 + seconds;
  const progress = ((totalSeconds - currentSeconds) / totalSeconds) * 100;

  useEffect(() => {
    if (isActive && !isPaused) {
      intervalRef.current = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            clearInterval(intervalRef.current);
            handleTimerComplete();
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive, isPaused, minutes, seconds]);

  const handleStart = () => {
    setIsActive(true);
    setIsPaused(false);
    setStartTime(new Date());
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  const handleStop = () => {
  if (!startTime) return;
  const confirmStop = window.confirm('Are you sure you want to stop this session?');
  if (confirmStop) {
    prepareSessionData(false);
  }
};

const handleTimerComplete = () => {
  if (!startTime) return;
  setIsActive(false);
  prepareSessionData(true);
};


  const prepareSessionData = (isCompleted) => {
  const endTime = new Date();
  const focusedSeconds = totalSeconds - currentSeconds; // how long this session actually ran

  // If user stopped immediately, avoid negative/0 values
  const safeFocusedSeconds = Math.max(focusedSeconds, 0);

  const sessionData = {
    startTime,
    endTime,
    totalFocusTime: safeFocusedSeconds,
    // for now, treat all focus as productive, 0 distracting
    productiveTime: safeFocusedSeconds,
    distractingTime: 0,
    sessionName: 'Focus session',
    notes: '',
    tags: [],
    apps: [],          // keep empty until you add real tracking
    isCompleted
  };

  setCurrentSessionData(sessionData);
  setShowModal(true);
};


  const handleSaveSession = async (sessionData) => {
  try {
    await sessionAPI.createSession(sessionData);
    console.log('Session saved successfully!');
    resetTimer();
  } catch (error) {
    console.error('Error saving session:', error);
  }
};


  const resetTimer = () => {
    setIsActive(false);
    setIsPaused(false);
    setMinutes(25);
    setSeconds(0);
    setStartTime(null);
    setShowModal(false);
    setCurrentSessionData(null);
  };

  return (
     <>
    <div className="timer-container">
      <div className="timer-header">
        <h2 className="app-title">Focus Timer</h2>
        <div className="usage-stats">
          <div className="stat-box">
            <span className="stat-label">Usage Time</span>
            <span className="stat-value">0h 0m</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Focus Time</span>
            <span className="stat-value">0h 0m</span>
          </div>
        </div>
      </div>


      <div className="timer-main">
        <div 
          className="timer-circle" 
          style={{
            background: `conic-gradient(#4ade80 ${progress}%, transparent ${progress}%)`
          }}
        >
          <div className="timer-inner">
            <h1 className="timer-display">{formatTime(minutes, seconds)}</h1>
            <p className="timer-label">Total focus</p>
            {isActive && (
              <button onClick={() => {}} className="edit-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
                Edit
              </button>
            )}
          </div>
        </div>


        {isPaused && (
          <div className="motivation-message">
            You're ready to make progress – let's start this session strong.
          </div>
        )}
      </div>


      <div className="timer-controls">
        {!isActive ? (
          <button onClick={handleStart} className="btn-primary">
            Start Focus Now
          </button>
        ) : (
          <div className="active-controls">
            <button onClick={handleStop} className="btn-secondary">
              Stop focusing
            </button>
            <button onClick={handlePause} className="btn-secondary">
              {isPaused ? 'Resume' : 'Pause'}
            </button>
          </div>
        )}
      </div>


      <div className="timer-footer">
        <div className="footer-icons">
          <button className="icon-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18V5l12-2v13"></path>
              <circle cx="6" cy="18" r="3"></circle>
              <circle cx="18" cy="16" r="3"></circle>
            </svg>
            Music
          </button>
          <button className="icon-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5"></circle>
              <line x1="12" y1="1" x2="12" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="23"></line>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
              <line x1="1" y1="12" x2="3" y2="12"></line>
              <line x1="21" y1="12" x2="23" y2="12"></line>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
            Theme
          </button>
          <button className="icon-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            Strict mode
          </button>
          <button className="icon-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
              <line x1="12" y1="18" x2="12.01" y2="18"></line>
            </svg>
            Apps
          </button>
        </div>
      </div>
    </div>
    {showModal && currentSessionData && (
        <SessionModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          sessionData={currentSessionData}
          onSave={handleSaveSession}
        />
      )}
    </>
  );
}


export default Timer;
