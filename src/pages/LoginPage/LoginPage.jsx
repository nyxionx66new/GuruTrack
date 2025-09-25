import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, ArrowRight, Sparkles, Shield, User, Building } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'
import { DEMO_ACCOUNTS } from '../../config/mockData'
import './LoginPage.css'

const LoginPage = () => {
  const { isDark } = useTheme()
  const { login, isLoading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'teacher'
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const from = location.state?.from?.pathname || '/dashboard/teacher'

  const navigateToSection = (sectionId) => {
    navigate(`/#${sectionId}`)
  }

  const handleChange = (e) => {
    setError('')
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const fillDemoCredentials = (userType) => {
    const demoAccount = DEMO_ACCOUNTS[userType]
    setFormData({
      email: demoAccount.email,
      password: demoAccount.password,
      userType: demoAccount.userType
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    try {
      await login(formData.email, formData.password, formData.userType)
      
      if (formData.userType === 'admin') {
        navigate('/dashboard/admin')
      } else {
        navigate(from)
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.')
    }
  }

  return (
    <div className="login-page">
      <div className="login-background">
        <div className="bg-mesh"></div>
        <div className="floating-orbs">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
          <div className="orb orb-4"></div>
        </div>
      </div>

      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="welcome-badge">
              <Sparkles size={16} />
              <span>Welcome to GuruTrack</span>
            </div>
            <h1 className="login-title">Sign in to continue</h1>
            <p className="login-subtitle">
              Access your personalized dashboard and unlock your teaching potential
            </p>
            
            {/* Demo Account Buttons */}
            <div className="demo-accounts">
              <p className="demo-label">Try Demo Accounts:</p>
              <div className="demo-buttons">
                <button 
                  type="button" 
                  className="demo-btn teacher-demo"
                  onClick={() => fillDemoCredentials('teacher')}
                >
                  <User size={16} />
                  Teacher Demo
                </button>
                <button 
                  type="button" 
                  className="demo-btn admin-demo"
                  onClick={() => fillDemoCredentials('admin')}
                >
                  <Building size={16} />
                  Admin Demo
                </button>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="user-type-selector">
              <div className="selector-header">
                <span>I am a</span>
              </div>
              <div className="selector-options">
                <label className={`selector-option ${formData.userType === 'teacher' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="userType"
                    value="teacher"
                    checked={formData.userType === 'teacher'}
                    onChange={handleChange}
                  />
                  <div className="option-content">
                    <User size={20} />
                    <span>Teacher</span>
                  </div>
                </label>
                <label className={`selector-option ${formData.userType === 'admin' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="userType"
                    value="admin"
                    checked={formData.userType === 'admin'}
                    onChange={handleChange}
                  />
                  <div className="option-content">
                    <Building size={20} />
                    <span>Administrator</span>
                  </div>
                </label>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-field-container">
                <div className="external-icon">
                  <Mail size={20} />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="modern-input"
                  data-testid="email-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-field-container">
                <div className="external-icon">
                  <Lock size={20} />
                </div>
                <div className="input-wrapper-with-toggle">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="modern-input"
                    data-testid="password-input"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    data-testid="password-toggle-btn"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="form-options">
              <label className="checkbox-wrapper">
                <input type="checkbox" />
                <span className="checkmark"></span>
                <span className="checkbox-text">Keep me signed in</span>
              </label>
              <Link to="#" className="forgot-link">Forgot password?</Link>
            </div>

            {error && (
              <div className="error-message">
                <span>{error}</span>
              </div>
            )}

            <button 
              type="submit" 
              className={`login-btn modern-btn ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
              data-testid="login-submit-btn"
            >
              {isLoading ? (
                <>
                  <div className="spinner"></div>
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className="login-footer">
            <div className="security-info">
              <Shield size={16} />
              <span>Your data is protected with enterprise-grade security</span>
            </div>
            <p className="signup-text">
              Want to learn more?
              <button 
                onClick={() => navigateToSection('features')} 
                className="signup-link"
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                View Features
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage