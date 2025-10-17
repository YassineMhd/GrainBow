import React from 'react';
import './ErrorMessage.css';

interface ErrorMessageProps {
  error: string;
  onDismiss: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ error, onDismiss }) => {
  return (
    <div className="error-banner">
      <div className="error-content">
        <span className="error-icon">⚠️</span>
        <span className="error-text">{error}</span>
        <button onClick={onDismiss} className="error-dismiss">
          ×
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;
