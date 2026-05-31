import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="dashboard-container" style={{ textAlign: 'center', padding: '5rem 0' }}>
      <h2 className="title">404 - Page Not Found</h2>
      <p className="subtitle" style={{ marginBottom: '2rem' }}>Oops! The page you are looking for does not exist.</p>
      <Link to="/" className="btn-primary" style={{ display: 'inline-block', width: 'auto' }}>Go Back Home</Link>
    </div>
  );
};

export default NotFound;
