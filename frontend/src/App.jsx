import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import LeadsPage from './pages/LeadsPage'
import SalesPage from './pages/SalesPage'
import PerformancePage from './pages/PerformancePage'
import './styles/Auth.css'
import './styles/App.css'

const ProtectedRoute = ({ children, isAuthenticated }) => {
  return isAuthenticated ? children : <Navigate to="/login" />
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    if (token && userData) {
      setIsAuthenticated(true)
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleAuthSuccess = (userData, token) => {
    if (token) {
      localStorage.setItem('token', token)
    }
    if (userData) {
      localStorage.setItem('user', JSON.stringify(userData))
      setUser(userData)
    }
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setIsAuthenticated(false)
    setUser(null)
  }

  return (
    <Router>
      {isAuthenticated && (
        <nav className="navbar">
          <div className="nav-container">
            <h1 className="logo">BDA Team Module</h1>
            <ul className="nav-links">
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/leads">Leads</Link></li>
              <li><Link to="/sales">Sales</Link></li>
              <li><Link to="/performance">Performance</Link></li>
              <li className="user-info">
                <span>{user?.name}</span>
                <button onClick={handleLogout} className="btn-logout">Logout</button>
              </li>
            </ul>
          </div>
        </nav>
      )}

      <Routes>
        <Route path="/login" element={
          isAuthenticated ? <Navigate to="/dashboard" /> : <Login onAuthSuccess={handleAuthSuccess} />
        } />
        <Route path="/register" element={
          isAuthenticated ? <Navigate to="/dashboard" /> : <Register onAuthSuccess={handleAuthSuccess} />
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/leads" element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <LeadsPage />
          </ProtectedRoute>
        } />
        <Route path="/sales" element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <SalesPage />
          </ProtectedRoute>
        } />
        <Route path="/performance" element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <PerformancePage />
          </ProtectedRoute>
        } />
        <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
      </Routes>
    </Router>
  )
}

export default App
