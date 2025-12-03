import { useState } from 'react';
import './SessionModal.css';

function SessionModal({ isOpen, onClose, sessionData, onSave }) {
  const [sessionName, setSessionName] = useState('Evening session');
  const [notes, setNotes] = useState('');
  const [selectedTag, setSelectedTag] = useState('Untagged');
 const [apps, setApps] = useState(sessionData.apps || []);


  const tags = ['Work', 'Study', 'Personal', 'Exercise', 'Reading', 'Untagged'];

  const handleSave = () => {
    const updatedSession = {
      ...sessionData,
      sessionName,
      notes,
      tags: selectedTag !== 'Untagged' ? [selectedTag] : [],
      apps: apps
    };
    onSave(updatedSession);
    onClose();
  };

  const handleDelete = () => {
    const confirmDelete = window.confirm('Are you sure you want to delete this session?');
    if (confirmDelete) {
      onClose();
    }
  };

  if (!isOpen) return null;

  const totalMinutes = Math.floor(sessionData.totalFocusTime / 60);
  const productiveMinutes = Math.floor(sessionData.productiveTime / 60);
  const distractingMinutes = Math.floor(sessionData.distractingTime / 60);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Save session</h2>
          <p className="session-time">
            {new Date(sessionData.startTime).toLocaleTimeString('en-US', { 
              hour: 'numeric', 
              minute: '2-digit',
              hour12: true 
            })} - {new Date(sessionData.endTime).toLocaleTimeString('en-US', { 
              hour: 'numeric', 
              minute: '2-digit',
              hour12: true 
            })}
          </p>
        </div>

        <div className="focus-stats">
          <div className="focus-circle-small">
            <div className="focus-time">{totalMinutes}m</div>
            <div className="focus-label">Total focus</div>
          </div>

          <div className="time-breakdown">
            <div className="breakdown-item">
              <div className="breakdown-dot productive"></div>
              <span>{productiveMinutes}m</span>
              <span className="breakdown-label">Productive</span>
            </div>
            <div className="breakdown-item">
              <div className="breakdown-dot distracting"></div>
              <span>{distractingMinutes}m</span>
              <span className="breakdown-label">Distracting</span>
            </div>
          </div>
        </div>

        <div className="session-input-group">
          <div className="input-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 20h9"></path>
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
            </svg>
          </div>
          <input
            type="text"
            value={sessionName}
            onChange={(e) => setSessionName(e.target.value)}
            placeholder="Evening session"
            className="session-input"
          />
        </div>

        <div className="session-input-group">
          <div className="input-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="8" y1="6" x2="21" y2="6"></line>
              <line x1="8" y1="12" x2="21" y2="12"></line>
              <line x1="8" y1="18" x2="21" y2="18"></line>
              <line x1="3" y1="6" x2="3.01" y2="6"></line>
              <line x1="3" y1="12" x2="3.01" y2="12"></line>
              <line x1="3" y1="18" x2="3.01" y2="18"></line>
            </svg>
          </div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="What did you focus on? Add notes here"
            className="session-textarea"
            rows="3"
          />
        </div>
        <div className="apps-section">
          <h4 className="section-title">Apps Used</h4>
          {apps.map((app, index) => (
            <div key={index} className="app-usage-item">
              <span className="app-usage-name">{app.name}</span>
              <div className="app-usage-right">
                <span className="app-usage-time">{app.time}m</span>
                <span className={`app-usage-category ${app.category}`}>
                  {app.category}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="tag-section">
          <div className="tag-header">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
              <line x1="7" y1="7" x2="7.01" y2="7"></line>
            </svg>
            <span>Tag</span>
          </div>
          <div className="tag-selector">
            <span className="tag-current">{selectedTag}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
          <div className="tag-dropdown">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`tag-option ${selectedTag === tag ? 'selected' : ''}`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <button onClick={handleSave} className="btn-save">
            Save
          </button>
          <button onClick={handleDelete} className="btn-delete">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default SessionModal;
