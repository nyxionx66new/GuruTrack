import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { 
  Users, 
  BarChart3, 
  Settings, 
  Target,
  TrendingUp,
  BookOpen,
  Award,
  AlertCircle,
  Plus,
  Search,
  Filter,
  Download,
  Edit,
  Eye,
  Trash2,
  Bell,
  User,
  LogOut,
  X,
  ChevronDown,
  GraduationCap,
  Calendar,
  MessageSquare,
  FileText,
  PieChart,
  Mail,
  Clock,
  CheckCircle,
  Star
} from 'lucide-react'
import { Line, Bar, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
} from 'chart.js'
import { ADMIN_DATA } from '../../config/mockData'
import AdminUserManagement from '../../components/AdminUserManagement/AdminUserManagement'
import AdminSettings from '../../components/AdminSettings/AdminSettings'
import './AdminDashboard.css'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const AdminDashboard = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [activeNavItem, setActiveNavItem] = useState('dashboard')
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfileDropdown, setShowProfileDropdown] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTeacher, setSelectedTeacher] = useState(null)
  const [showNewTeacherModal, setShowNewTeacherModal] = useState(false)

  // Mock data for admin dashboard
  const adminStats = {
    totalTeachers: 45,
    totalStudents: 1250,
    averagePerformance: 87,
    activeClasses: 156,
    pendingReports: 8,
    systemAlerts: 3
  }

  const teachersData = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@school.edu',
      department: 'Mathematics',
      subjects: ['Algebra II', 'Geometry', 'Calculus'],
      students: 156,
      performance: 94,
      status: 'active',
      joinDate: '2020-09-01',
      avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.chen@school.edu',
      department: 'Science',
      subjects: ['Physics', 'Chemistry'],
      students: 134,
      performance: 91,
      status: 'active',
      joinDate: '2019-08-15',
      avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      email: 'emily.rodriguez@school.edu',
      department: 'English',
      subjects: ['Literature', 'Writing'],
      students: 142,
      performance: 96,
      status: 'active',
      joinDate: '2021-01-10',
      avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150'
    }
  ]

  const performanceData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'School Performance',
        data: [85, 87, 89, 88, 91, 87],
        borderColor: '#007aff',
        backgroundColor: 'rgba(0, 122, 255, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  }

  const departmentData = {
    labels: ['Mathematics', 'Science', 'English', 'History', 'Arts'],
    datasets: [
      {
        data: [12, 8, 10, 6, 9],
        backgroundColor: [
          '#007aff',
          '#5856d6',
          '#ff375f',
          '#ff9500',
          '#34c759'
        ]
      }
    ]
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications)
    setShowProfileDropdown(false)
  }

  const handleProfileClick = () => {
    setShowProfileDropdown(!showProfileDropdown)
    setShowNotifications(false)
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          color: 'rgba(255, 255, 255, 0.7)'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(28, 28, 30, 0.95)',
        titleColor: '#ffffff',
        bodyColor: 'rgba(255, 255, 255, 0.7)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)'
        }
      },
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)'
        }
      }
    }
  }

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 20,
          color: 'rgba(255, 255, 255, 0.7)'
        }
      }
    }
  }

  const renderPageContent = () => {
    switch (activeNavItem) {
      case 'dashboard':
        return renderDashboardContent()
      case 'teachers':
        return <AdminUserManagement />
      case 'students':
        return renderStudentsContent()
      case 'analytics':
        return renderAnalyticsContent()
      case 'reports':
        return renderReportsContent()
      case 'settings':
        return <AdminSettings />
      default:
        return renderDashboardContent()
    }
  }

  const renderDashboardContent = () => (
    <>
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <h1>Welcome back, {user?.name?.split(' ')[0] || 'Dr. Chen'}!</h1>
          <p>Here's your school's performance overview</p>
        </div>
        <div className="welcome-actions">
          <button className="action-btn secondary">
            <FileText size={20} />
            Generate Report
          </button>
          <button className="action-btn primary" onClick={() => setShowNewTeacherModal(true)}>
            <Plus size={20} />
            Add Teacher
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{adminStats.totalTeachers}</div>
            <div className="stat-label">Total Teachers</div>
            <div className="stat-change positive">+3 this month</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <GraduationCap size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{adminStats.totalStudents}</div>
            <div className="stat-label">Total Students</div>
            <div className="stat-change positive">+45 this month</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <BarChart3 size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{adminStats.averagePerformance}%</div>
            <div className="stat-label">Avg Performance</div>
            <div className="stat-change positive">+2% this month</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <BookOpen size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{adminStats.activeClasses}</div>
            <div className="stat-label">Active Classes</div>
            <div className="stat-change neutral">No change</div>
          </div>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="admin-dashboard-grid">
        {/* Performance Chart */}
        <div className="dashboard-card chart-card">
          <div className="card-header">
            <h3>School Performance Trends</h3>
            <TrendingUp size={20} />
          </div>
          <div className="chart-container">
            <Line data={performanceData} options={chartOptions} />
          </div>
        </div>

        {/* Department Distribution */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Teachers by Department</h3>
            <PieChart size={20} />
          </div>
          <div className="chart-container">
            <Doughnut data={departmentData} options={doughnutOptions} />
          </div>
        </div>

        {/* Recent Activities */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Recent Activities</h3>
            <Clock size={20} />
          </div>
          <div className="activities-list">
            <div className="activity-item">
              <div className="activity-icon">
                <Users size={20} />
              </div>
              <div className="activity-content">
                <p>New teacher Sarah Johnson joined Mathematics department</p>
                <span className="activity-time">2 hours ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">
                <BarChart3 size={20} />
              </div>
              <div className="activity-content">
                <p>Monthly performance report generated</p>
                <span className="activity-time">4 hours ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">
                <AlertCircle size={20} />
              </div>
              <div className="activity-content">
                <p>System maintenance scheduled for weekend</p>
                <span className="activity-time">1 day ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Top Performers */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Top Performing Teachers</h3>
            <Award size={20} />
          </div>
          <div className="performers-list">
            {teachersData.slice(0, 3).map((teacher, index) => (
              <div key={teacher.id} className="performer-item">
                <div className="performer-rank">#{index + 1}</div>
                <img src={teacher.avatar} alt={teacher.name} className="performer-avatar" />
                <div className="performer-info">
                  <h4>{teacher.name}</h4>
                  <p>{teacher.department}</p>
                </div>
                <div className="performer-score">{teacher.performance}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )

  const renderTeachersContent = () => (
    <div className="page-content">
      <div className="page-header">
        <h2>Teachers Management</h2>
        <div className="page-actions">
          <div className="search-bar">
            <Search size={20} />
            <input 
              type="text" 
              placeholder="Search teachers..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select className="filter-select">
            <option value="all">All Departments</option>
            <option value="mathematics">Mathematics</option>
            <option value="science">Science</option>
            <option value="english">English</option>
          </select>
          <button className="action-btn primary" onClick={() => setShowNewTeacherModal(true)}>
            <Plus size={20} />
            Add Teacher
          </button>
        </div>
      </div>
      
      <div className="teachers-grid">
        {teachersData.map(teacher => (
          <div key={teacher.id} className="teacher-card">
            <div className="teacher-header">
              <img src={teacher.avatar} alt={teacher.name} className="teacher-avatar" />
              <div className="teacher-info">
                <h3>{teacher.name}</h3>
                <p>{teacher.department}</p>
                <span className="teacher-email">{teacher.email}</span>
              </div>
              <div className="teacher-actions">
                <button className="icon-btn">
                  <Eye size={16} />
                </button>
                <button className="icon-btn">
                  <Edit size={16} />
                </button>
                <button className="icon-btn">
                  <MessageSquare size={16} />
                </button>
              </div>
            </div>
            <div className="teacher-stats">
              <div className="stat-item">
                <span className="stat-label">Students</span>
                <span className="stat-value">{teacher.students}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Performance</span>
                <span className="stat-value">{teacher.performance}%</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Status</span>
                <span className={`status-badge ${teacher.status}`}>{teacher.status}</span>
              </div>
            </div>
            <div className="teacher-subjects">
              <h4>Subjects:</h4>
              <div className="subjects-list">
                {teacher.subjects.map((subject, index) => (
                  <span key={index} className="subject-tag">{subject}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderStudentsContent = () => (
    <div className="page-content">
      <div className="page-header">
        <h2>Students Overview</h2>
        <div className="page-actions">
          <button className="action-btn secondary">
            <Download size={20} />
            Export Data
          </button>
        </div>
      </div>
      
      <div className="students-overview">
        <div className="overview-stats">
          <div className="overview-card">
            <h3>Total Students</h3>
            <div className="overview-value">1,250</div>
            <div className="overview-change positive">+45 this month</div>
          </div>
          <div className="overview-card">
            <h3>Average Grade</h3>
            <div className="overview-value">87%</div>
            <div className="overview-change positive">+2% this month</div>
          </div>
          <div className="overview-card">
            <h3>Attendance Rate</h3>
            <div className="overview-value">94%</div>
            <div className="overview-change neutral">No change</div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderAnalyticsContent = () => (
    <div className="page-content">
      <div className="page-header">
        <h2>Analytics Dashboard</h2>
        <div className="page-actions">
          <select className="time-filter">
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
          </select>
        </div>
      </div>
      
      <div className="analytics-grid">
        <div className="analytics-card">
          <div className="card-header">
            <h3>Performance Trends</h3>
            <TrendingUp size={20} />
          </div>
          <div className="chart-container">
            <Line data={performanceData} options={chartOptions} />
          </div>
        </div>
        
        <div className="analytics-card">
          <div className="card-header">
            <h3>Department Distribution</h3>
            <PieChart size={20} />
          </div>
          <div className="chart-container">
            <Doughnut data={departmentData} options={doughnutOptions} />
          </div>
        </div>
      </div>
    </div>
  )

  const renderReportsContent = () => (
    <div className="page-content">
      <div className="page-header">
        <h2>Reports</h2>
        <div className="page-actions">
          <button className="action-btn primary">
            <Plus size={20} />
            Generate Report
          </button>
        </div>
      </div>
      
      <div className="reports-grid">
        <div className="report-card">
          <div className="report-header">
            <h3>Monthly Performance Report</h3>
            <span className="report-date">Generated: Today</span>
          </div>
          <div className="report-content">
            <p>Comprehensive analysis of school performance metrics</p>
            <div className="report-actions">
              <button className="action-btn secondary">
                <Eye size={16} />
                View
              </button>
              <button className="action-btn secondary">
                <Download size={16} />
                Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderSettingsContent = () => (
    <div className="page-content">
      <div className="page-header">
        <h2>System Settings</h2>
      </div>
      
      <div className="settings-grid">
        <div className="settings-card">
          <div className="settings-header">
            <Settings size={24} />
            <h3>General Settings</h3>
          </div>
          <div className="settings-content">
            <p>Configure general system parameters and preferences</p>
            <button className="action-btn secondary">Configure</button>
          </div>
        </div>
        
        <div className="settings-card">
          <div className="settings-header">
            <Users size={24} />
            <h3>User Management</h3>
          </div>
          <div className="settings-content">
            <p>Manage user roles, permissions, and access controls</p>
            <button className="action-btn secondary">Manage</button>
          </div>
        </div>
      </div>
    </div>
  )

  const sidebarNavItems = [
    {
      section: 'Main',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 size={20} /> },
        { id: 'teachers', label: 'Teachers', icon: <Users size={20} /> },
        { id: 'students', label: 'Students', icon: <GraduationCap size={20} /> },
      ]
    },
    {
      section: 'Analytics',
      items: [
        { id: 'analytics', label: 'Analytics', icon: <PieChart size={20} /> },
        { id: 'reports', label: 'Reports', icon: <FileText size={20} /> },
      ]
    },
    {
      section: 'System',
      items: [
        { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
      ]
    }
  ]

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.notification-container')) {
        setShowNotifications(false)
      }
      if (!event.target.closest('.profile-container')) {
        setShowProfileDropdown(false)
      }
    }

    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <div className="dashboard-sidebar">
        <div className="sidebar-header">
          <a href="/" className="sidebar-logo">
            <div className="logo-icon">
              <Settings size={20} />
            </div>
            <span>GuruTrack Admin</span>
          </a>
        </div>
        
        <nav className="sidebar-nav">
          {sidebarNavItems.map((section, index) => (
            <div key={index} className="nav-section">
              <div className="nav-section-title">{section.section}</div>
              {section.items.map((item) => (
                <a
                  key={item.id}
                  href="#"
                  className={`nav-item ${activeNavItem === item.id ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault()
                    setActiveNavItem(item.id)
                  }}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          ))}
        </nav>
      </div>

      {/* Main Content Wrapper */}
      <div className="dashboard-main-wrapper">
        {/* Header */}
        <div className="dashboard-header">
          <div className="header-content">
            <h1 className="header-title">Admin Dashboard</h1>
            
            <div className="header-actions">
              <div className="notification-container">
                <button 
                  className="notification-btn"
                  onClick={handleNotificationClick}
                >
                  <Bell size={20} />
                  <span className="notification-badge">3</span>
                </button>
                
                {showNotifications && (
                  <div className="notifications-dropdown">
                    <div className="notifications-header">
                      <h3>Notifications</h3>
                    </div>
                    <div className="notifications-list">
                      <div className="notification-item unread">
                        <div className="notification-content">
                          <h4>New teacher registration</h4>
                          <p>Sarah Johnson has submitted her application</p>
                          <span className="notification-time">10 minutes ago</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="profile-container">
                <div className="user-profile" onClick={handleProfileClick}>
                  <img 
                    src={user?.avatar || ADMIN_DATA.profile.avatar} 
                    alt={user?.name || ADMIN_DATA.profile.name}
                    className="user-avatar"
                  />
                  <div className="user-info">
                    <span className="user-name">{user?.name || ADMIN_DATA.profile.name}</span>
                    <span className="user-role">{user?.role || ADMIN_DATA.profile.role}</span>
                  </div>
                  <ChevronDown size={16} />
                </div>
                
                {showProfileDropdown && (
                  <div className="profile-dropdown">
                    <button className="profile-menu-item">
                      <User size={16} />
                      <span>View Profile</span>
                    </button>
                    <button className="profile-menu-item">
                      <Settings size={16} />
                      <span>Settings</span>
                    </button>
                    <div className="profile-menu-divider"></div>
                    <button className="profile-menu-item danger" onClick={handleLogout}>
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="dashboard-main">
          {renderPageContent()}
        </div>
      </div>

      {/* New Teacher Modal */}
      {showNewTeacherModal && (
        <div className="modal-overlay" onClick={() => setShowNewTeacherModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Teacher</h2>
              <button className="close-btn" onClick={() => setShowNewTeacherModal(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="modal-content">
              <form className="teacher-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" placeholder="Enter full name" className="form-input" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" placeholder="Enter email address" className="form-input" />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Department</label>
                    <select className="form-select">
                      <option value="">Select department</option>
                      <option value="mathematics">Mathematics</option>
                      <option value="science">Science</option>
                      <option value="english">English</option>
                      <option value="history">History</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input type="tel" placeholder="Enter phone number" className="form-input" />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Subjects</label>
                  <input type="text" placeholder="e.g., Algebra II, Geometry" className="form-input" />
                </div>
              </form>
            </div>
            
            <div className="modal-footer">
              <button className="action-btn secondary" onClick={() => setShowNewTeacherModal(false)}>
                Cancel
              </button>
              <button className="action-btn primary">
                <Plus size={20} />
                Add Teacher
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard