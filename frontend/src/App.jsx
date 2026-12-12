import React, { useContext } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddApplication from './pages/AddApplication';
import EditApplication from './pages/EditApplication';

import { AuthContext } from './context/AuthContext';

function App() {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <div>
      <nav style={{ padding: '20px', background: '#eeeeee' }}>
        {!isAuthenticated ? (
          <>
            <Link to="/" style={{ marginRight: '20px' }}>
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        ) : (
          <Link to="/dashboard">
            Dashboard
          </Link>
        )}
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />
          }
        />

        <Route
          path="/register"
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />
          }
        />

        <Route
          path="/dashboard"
          element={
            isAuthenticated ? <Dashboard /> : <Navigate to="/" replace />
          }
        />

        <Route
          path="/add-application"
          element={
            isAuthenticated ? <AddApplication /> : <Navigate to="/" replace />
          }
        />

        <Route
          path="/edit-application/:id"
          element={
            isAuthenticated ? <EditApplication /> : <Navigate to="/" replace />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
