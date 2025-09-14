import React from "react";

const ErrorDisplay = ({ error, onRetry, onClose }) => {
  if (!error) return null;

  return (
    <div className="error">
      <div className="error-header">
        <h3>⚠️ Error</h3>
        {onClose && (
          <button className="error-close" onClick={onClose}>
            ✕
          </button>
        )}
      </div>

      <div className="error-content">
        <p>{error}</p>

        {onRetry && (
          <div className="error-actions">
            <button className="btn btn-primary" onClick={onRetry}>
              🔄 Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ErrorDisplay;
