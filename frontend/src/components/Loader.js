import React from 'react';

function Loader() {
  return (
    <div className="loader" role="status" aria-label="Loading">
      <div className="spinner" />
      <span>Loading...</span>
    </div>
  );
}

export default Loader;
