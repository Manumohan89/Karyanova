import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * PrivateRoute — wraps protected pages.
 *
 * Checks that a JWT token exists in localStorage AND that it has not expired.
 * We decode the payload (base64) client-side to read the `exp` claim without
 * importing a library — signature verification is still done server-side on
 * every API call via authMiddleware.
 *
 * Security note: tokens are stored in localStorage (XSS risk). The preferred
 * fix is httpOnly SameSite=Strict cookies — see the security README for steps.
 */
function getTokenExpiry(token) {
  try {
    // JWT payload is the second base64url segment
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.exp ? payload.exp * 1000 : null; // convert to ms
  } catch {
    return null;
  }
}

function isTokenValid(token) {
  if (!token) return false;
  const expiry = getTokenExpiry(token);
  if (expiry === null) return false; // malformed token — reject
  return Date.now() < expiry;
}

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  if (!isTokenValid(token)) {
    // Clean up stale/invalid token so user sees the login page fresh
    if (token) {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
    }
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default PrivateRoute;
