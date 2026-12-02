
import React, { useContext } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

import { AuthContext } from './context/AuthContext';

function App() {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <div>
      <nav style={{ padding: '20px', background: '#eeeeee' }}>
        <Link to="/" style={{ marginRight: '20px' }}>
          Login
        </Link>

        <Link to="/register">
          Register
        </Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated ? <Navigate to="/dashboard" /> : <Login />
          }
        />

        <Route
          path="/register"
          element={
            isAuthenticated ? <Navigate to="/dashboard" /> : <Register />
          }
        />

        <Route
          path="/dashboard"
          element={
            isAuthenticated ? <Dashboard /> : <Navigate to="/" />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
