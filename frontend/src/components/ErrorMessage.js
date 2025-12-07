import React from 'react';

function ErrorMessage({ message }) {
  return (
    <div className="error-message" role="alert">
      {message}
    </div>
  );
}

export default ErrorMessage;
