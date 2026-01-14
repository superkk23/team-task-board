/**
 * Error Message Component
 * Displays error messages as toast notifications
 */

import { useEffect, useState } from 'react';
import './ErrorMessage.css';

const ErrorMessage = ({ message, onDismiss }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);
  }, [message]);

  useEffect(() => {
    if (!message) return;

    // Auto-dismiss after 5 seconds
    const timer = setTimeout(() => {
      handleDismiss();
    }, 5000);

    return () => clearTimeout(timer);
  }, [message]);

  const handleDismiss = () => {
    setVisible(false);
    setTimeout(() => {
      onDismiss();
    }, 300); // Wait for animation
  };

  if (!message) return null;

  return (
    <div className={`error-message ${visible ? 'visible' : ''}`}>
      <div className="error-content">
        <span className="error-icon">⚠️</span>
        <span className="error-text">{message}</span>
        <button className="error-dismiss" onClick={handleDismiss}>
          ×
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;
