import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../api/authApi';

export default function NavBar() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  const linkStyle = {
    color: '#e5e7eb',
    textDecoration: 'none',
    fontSize: '0.9rem'
  };

  return (
    <nav
      style={{
        padding: '0.75rem 1rem',
        background: '#020617',
        borderBottom: '1px solid var(--color-primary-faint)',
        marginBottom: '1rem',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.75rem',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        <Link to="/" style={linkStyle}>Dashboard</Link>
        <Link to="/upload" style={linkStyle}>Upload</Link>
        <Link to="/search" style={linkStyle}>Search</Link>
        <Link to="/review" style={linkStyle}>Review</Link>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        {user && (
          <span style={{ color: '#9ca3af', fontSize: '0.8rem' }}>
            {user.name} ({user.role})
          </span>
        )}

        {!user && (
          <>
            <Link to="/login" style={linkStyle}>Login</Link>
            <Link to="/signup" style={linkStyle}>Sign up</Link>
          </>
        )}

        {user && (
          <button
            onClick={handleLogout}
            style={{
              padding: '0.25rem 0.6rem',
              borderRadius: 999,
              border: '1px solid var(--color-primary-faint)',
              background: 'transparent',
              color: '#e5e7eb',
              fontSize: '0.8rem',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
