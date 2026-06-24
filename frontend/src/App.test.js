/**
 * Smoke tests — verify the app renders without crashing and key routes exist.
 * These replace the create-react-app default test which looked for "learn react"
 * — a string that was never in this application.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

// Test individual public components in isolation to avoid full App provider chain
import Login from './components/Login';
import Register from './components/Register';

// Mock axios to avoid real network calls in tests
jest.mock('axios', () => ({
  get:  jest.fn(() => Promise.resolve({ data: {} })),
  post: jest.fn(() => Promise.resolve({ data: {} })),
}));

describe('Campus Connect — smoke tests', () => {
  test('Login page renders without crashing', () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );
    // Login should have an email/username field
    expect(
      screen.getByRole('button', { name: /login|sign in/i })
    ).toBeInTheDocument();
  });

  test('Register page renders without crashing', () => {
    render(
      <MemoryRouter>
        <Register />
      </MemoryRouter>
    );
    expect(
      screen.getByRole('button', { name: /register|sign up|create/i })
    ).toBeInTheDocument();
  });

  test('PrivateRoute rejects a missing token', () => {
    // Ensure no token is set
    localStorage.removeItem('token');
    // Dynamically import to get fresh module state
    const PrivateRoute = require('./components/PrivateRoute').default;
    const { container } = render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <PrivateRoute>
          <div data-testid="protected">Protected Content</div>
        </PrivateRoute>
      </MemoryRouter>
    );
    expect(screen.queryByTestId('protected')).not.toBeInTheDocument();
  });

  test('PrivateRoute rejects an expired token', () => {
    // JWT with exp in the past: header.payload.sig
    // payload = { userId: 1, exp: 1 } (epoch 1 = very past)
    const expiredToken = [
      btoa('{"alg":"HS256","typ":"JWT"}'),
      btoa(JSON.stringify({ userId: 1, exp: 1 })),
      'fakesig',
    ].join('.');
    localStorage.setItem('token', expiredToken);

    const PrivateRoute = require('./components/PrivateRoute').default;
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <PrivateRoute>
          <div data-testid="protected">Protected Content</div>
        </PrivateRoute>
      </MemoryRouter>
    );
    expect(screen.queryByTestId('protected')).not.toBeInTheDocument();
    localStorage.removeItem('token');
  });
});
