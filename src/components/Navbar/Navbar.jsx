import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Sun, Moon, ArrowLeft, LogOut, User } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'
import './Navbar.css'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()
  const { user, isAuthenticated, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      window.location.href = `/#${sectionId}`
      return
    }
    
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  const handleNavClick = (e, sectionId) => {
    e.preventDefault()
    scrollToSection(sectionId)
  }

  const isLoginPage = location.pathname === '/login'
  const isDashboardPage = location.pathname.includes('/dashboard')

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const navigateToDashboard = () => {
    if (user?.userType === 'admin') {
      navigate('/dashboard/admin')
    } else {
      navigate('/dashboard/teacher')
    }
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${isLoginPage ? 'login-nav' : ''}`}>
      <div className="navbar-container">
        {isLoginPage ? (
          <Link to="/" className="back-button">
            <ArrowLeft size={20} />
            <span>Back</span>
          </Link>
        ) : (
          <Link to="/" className="navbar-logo">
            <span className="logo-text">GuruTrack</span>
          </Link>
        )}
        
        {!isLoginPage && !isDashboardPage && !isAuthenticated && (
          <div className="navbar-menu">
            <div className="nav-links">
              <Link to="/" className="nav-link">Home</Link>
              <a 
                href="#features" 
                className="nav-link"
                onClick={(e) => handleNavClick(e, 'features')}
              >
                Features
              </a>
              <a 
                href="#about" 
                className="nav-link"
                onClick={(e) => handleNavClick(e, 'about')}
              >
                About
              </a>
            </div>
            
            <div className="nav-actions">
              <button 
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              
              <Link to="/login" className="nav-cta">
                <span>Get Started</span>
              </Link>
            </div>
          </div>
        )}

        {!isLoginPage && !isDashboardPage && isAuthenticated && (
          <div className="navbar-menu">
            <div className="nav-links">
              <Link to="/" className="nav-link">Home</Link>
              <button 
                onClick={navigateToDashboard}
                className="nav-link nav-button"
              >
                Dashboard
              </button>
            </div>
            
            <div className="nav-actions">
              <button 
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              
              <div className="user-menu">
                <span className="user-name">{user?.name}</span>
                <button onClick={handleLogout} className="nav-cta logout-btn" data-testid="logout-btn">
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {isLoginPage && (
          <div className="login-nav-actions">
            <button 
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        )}

        {!isLoginPage && !isDashboardPage && (
          <div className="mobile-actions">
            <button 
              className="theme-toggle mobile-theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            
            <button 
              className="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        )}

        {!isLoginPage && !isDashboardPage && (
          <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
            <Link to="/" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
              Home
            </Link>
            <a 
              href="#features" 
              className="mobile-nav-link"
              onClick={(e) => {
                handleNavClick(e, 'features')
                setIsMobileMenuOpen(false)
              }}
            >
              Features
            </a>
            <a 
              href="#about" 
              className="mobile-nav-link"
              onClick={(e) => {
                handleNavClick(e, 'about')
                setIsMobileMenuOpen(false)
              }}
            >
              About
            </a>
            <Link to="/login" className="mobile-cta" onClick={() => setIsMobileMenuOpen(false)}>
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar