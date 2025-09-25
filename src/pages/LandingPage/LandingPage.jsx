import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  TrendingUp, 
  MessageSquare, 
  Target, 
  ArrowRight, 
  Sparkles, 
  Zap,
  Users,
  BarChart3,
  Award,
  BookOpen,
  CheckCircle,
  Star,
  Globe,
  Shield
} from 'lucide-react'
import './LandingPage.css'

const LandingPage = () => {
  const navigate = useNavigate()

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg">
          <div className="hero-grid"></div>
          <div className="hero-gradient"></div>
        </div>
        
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <div className="hero-badge">
                <Sparkles size={16} />
                <span>Trusted by 500+ Schools Worldwide</span>
              </div>
              
              <h1 className="hero-title">
                Transform Your
                <span className="gradient-text"> Teaching Excellence</span>
              </h1>
              
              <p className="hero-description">
                Empower educators with AI-driven insights, streamlined performance tracking, 
                and personalized growth paths. Join thousands of schools revolutionizing 
                teacher development.
              </p>
              
              <div className="hero-actions">
                <Link to="/login" className="btn btn-primary hero-cta">
                  <span>Start Free Trial</span>
                  <ArrowRight size={20} />
                  <div className="btn-glow"></div>
                </Link>
                
                <button className="btn btn-secondary" onClick={() => scrollToSection('about')}>
                  <span>Watch Demo</span>
                </button>
              </div>
              
              <div className="hero-stats">
                <div className="stat">
                  <div className="stat-number">10K+</div>
                  <div className="stat-label">Teachers</div>
                </div>
                <div className="stat">
                  <div className="stat-number">500+</div>
                  <div className="stat-label">Schools</div>
                </div>
                <div className="stat">
                  <div className="stat-number">95%</div>
                  <div className="stat-label">Satisfaction</div>
                </div>
              </div>
            </div>
            
            <div className="hero-visual">
              <div className="dashboard-preview">
                <div className="preview-header">
                  <div className="preview-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className="preview-title">GuruTrack Dashboard</div>
                </div>
                <div className="preview-content">
                  <div className="preview-nav">
                    <div className="nav-item active">Overview</div>
                    <div className="nav-item">Performance</div>
                    <div className="nav-item">Growth</div>
                  </div>
                  <div className="preview-main">
                    <div className="metric-cards">
                      <div className="metric-card">
                        <div className="metric-icon">
                          <TrendingUp size={20} />
                        </div>
                        <div className="metric-value">94%</div>
                        <div className="metric-label">Performance</div>
                      </div>
                      <div className="metric-card">
                        <div className="metric-icon">
                          <Users size={20} />
                        </div>
                        <div className="metric-value">156</div>
                        <div className="metric-label">Students</div>
                      </div>
                    </div>
                    <div className="chart-area">
                      <div className="chart-bars">
                        <div className="chart-bar" style={{'--height': '60%'}}></div>
                        <div className="chart-bar" style={{'--height': '80%'}}></div>
                        <div className="chart-bar" style={{'--height': '45%'}}></div>
                        <div className="chart-bar" style={{'--height': '90%'}}></div>
                        <div className="chart-bar" style={{'--height': '70%'}}></div>
                        <div className="chart-bar" style={{'--height': '85%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="floating-elements">
                <div className="floating-card card-1">
                  <Award size={24} />
                  <span>Excellence Award</span>
                </div>
                <div className="floating-card card-2">
                  <Star size={20} />
                  <span>4.9/5 Rating</span>
                </div>
                <div className="floating-card card-3">
                  <CheckCircle size={20} />
                  <span>Goal Achieved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">
              <Zap size={16} />
              <span>Powerful Features</span>
            </div>
            <h2 className="section-title">Everything You Need to Excel</h2>
            <p className="section-subtitle">
              Comprehensive tools designed to elevate teaching standards and drive 
              measurable improvements in educational outcomes.
            </p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <div className="icon-container">
                  <BarChart3 size={32} />
                </div>
              </div>
              <h3 className="feature-title">Smart Analytics</h3>
              <p className="feature-description">
                AI-powered insights that transform raw data into actionable recommendations 
                for continuous improvement and growth.
              </p>
              <div className="feature-benefits">
                <div className="benefit">
                  <CheckCircle size={16} />
                  <span>Real-time performance tracking</span>
                </div>
                <div className="benefit">
                  <CheckCircle size={16} />
                  <span>Predictive analytics</span>
                </div>
              </div>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <div className="icon-container">
                  <MessageSquare size={32} />
                </div>
              </div>
              <h3 className="feature-title">360° Feedback</h3>
              <p className="feature-description">
                Comprehensive feedback system connecting teachers, students, and administrators 
                for holistic professional development.
              </p>
              <div className="feature-benefits">
                <div className="benefit">
                  <CheckCircle size={16} />
                  <span>Multi-source feedback</span>
                </div>
                <div className="benefit">
                  <CheckCircle size={16} />
                  <span>Anonymous surveys</span>
                </div>
              </div>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <div className="icon-container">
                  <Target size={32} />
                </div>
              </div>
              <h3 className="feature-title">Goal Management</h3>
              <p className="feature-description">
                Set, track, and achieve professional goals with personalized roadmaps 
                and milestone celebrations.
              </p>
              <div className="feature-benefits">
                <div className="benefit">
                  <CheckCircle size={16} />
                  <span>SMART goal setting</span>
                </div>
                <div className="benefit">
                  <CheckCircle size={16} />
                  <span>Progress tracking</span>
                </div>
              </div>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <div className="icon-container">
                  <BookOpen size={32} />
                </div>
              </div>
              <h3 className="feature-title">Learning Paths</h3>
              <p className="feature-description">
                Personalized professional development journeys with curated resources 
                and skill-building opportunities.
              </p>
              <div className="feature-benefits">
                <div className="benefit">
                  <CheckCircle size={16} />
                  <span>Customized curricula</span>
                </div>
                <div className="benefit">
                  <CheckCircle size={16} />
                  <span>Certification tracking</span>
                </div>
              </div>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <div className="icon-container">
                  <Shield size={32} />
                </div>
              </div>
              <h3 className="feature-title">Secure & Compliant</h3>
              <p className="feature-description">
                Enterprise-grade security with full compliance to educational data 
                privacy standards and regulations.
              </p>
              <div className="feature-benefits">
                <div className="benefit">
                  <CheckCircle size={16} />
                  <span>FERPA compliant</span>
                </div>
                <div className="benefit">
                  <CheckCircle size={16} />
                  <span>End-to-end encryption</span>
                </div>
              </div>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <div className="icon-container">
                  <Globe size={32} />
                </div>
              </div>
              <h3 className="feature-title">Global Insights</h3>
              <p className="feature-description">
                Benchmark performance against global standards and connect with 
                educators worldwide for collaborative growth.
              </p>
              <div className="feature-benefits">
                <div className="benefit">
                  <CheckCircle size={16} />
                  <span>International benchmarks</span>
                </div>
                <div className="benefit">
                  <CheckCircle size={16} />
                  <span>Peer networking</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <div className="section-badge">
                <Users size={16} />
                <span>About GuruTrack</span>
              </div>
              <h2 className="section-title">Empowering Educators Worldwide</h2>
              <p className="about-description">
                Founded by educators, for educators, GuruTrack bridges the gap between 
                traditional teaching methods and modern performance analytics. Our platform 
                has helped thousands of teachers unlock their potential and achieve 
                unprecedented levels of professional growth.
              </p>
              
              <div className="about-features">
                <div className="about-feature">
                  <div className="about-feature-icon">
                    <Award size={24} />
                  </div>
                  <div className="about-feature-content">
                    <h4>Award-Winning Platform</h4>
                    <p>Recognized by EdTech leaders for innovation in teacher development</p>
                  </div>
                </div>
                
                <div className="about-feature">
                  <div className="about-feature-icon">
                    <Users size={24} />
                  </div>
                  <div className="about-feature-content">
                    <h4>Trusted Community</h4>
                    <p>Join a global network of passionate educators driving change</p>
                  </div>
                </div>
                
                <div className="about-feature">
                  <div className="about-feature-icon">
                    <TrendingUp size={24} />
                  </div>
                  <div className="about-feature-content">
                    <h4>Proven Results</h4>
                    <p>Average 40% improvement in teaching effectiveness scores</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="about-visual">
              <div className="about-image">
                <img 
                  src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Teachers collaborating" 
                />
                <div className="about-overlay">
                  <div className="overlay-stat">
                    <div className="overlay-number">500+</div>
                    <div className="overlay-label">Schools</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <div className="cta-badge">
              <Sparkles size={16} />
              <span>Ready to Transform?</span>
            </div>
            
            <h2 className="cta-title">Start Your Journey Today</h2>
            <p className="cta-description">
              Join thousands of educators who have already transformed their teaching 
              practice with GuruTrack. Start your free trial and experience the difference.
            </p>
            
            <div className="cta-actions">
              <Link to="/login" className="btn btn-primary cta-button">
                <span>Start Free Trial</span>
                <ArrowRight size={20} />
                <div className="btn-glow"></div>
              </Link>
              <button className="btn btn-secondary" onClick={() => scrollToSection('features')}>
                <span>Schedule Demo</span>
              </button>
            </div>
            
            <div className="cta-guarantee">
              <CheckCircle size={20} />
              <span>30-day money-back guarantee • No credit card required</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage