import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { 
  TEACHER_DATA, 
  CLASSES_DATA, 
  LESSON_PLANS_DATA, 
  STUDENTS_DATA, 
  PERFORMANCE_DATA, 
  REPORTS_DATA, 
  MESSAGES_DATA, 
  FEEDBACK_DATA 
} from '../../config/mockData'
import { 
  Bell, 
  User, 
  TrendingUp, 
  Users, 
  BookOpen, 
  Calendar,
  Award,
  MessageSquare,
  CheckCircle,
  Plus,
  Eye,
  BarChart3,
  Target,
  Clock,
  AlertCircle,
  Home,
  FileText,
  Settings,
  LogOut,
  X,
  GraduationCap,
  PieChart,
  Mail,
  ChevronDown,
  Search,
  Filter,
  Download,
  Edit,
  Trash2,
  Send,
  Star,
  Calendar as CalendarIcon,
  Clock as ClockIcon,
  Users as UsersIcon,
  BookOpen as BookOpenIcon,
  Save
} from 'lucide-react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import './TeacherDashboard.css'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const TeacherDashboard = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState(TEACHER_DATA.notifications)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfileDropdown, setShowProfileDropdown] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [activeNavItem, setActiveNavItem] = useState('dashboard')
  const [showNewLessonModal, setShowNewLessonModal] = useState(false)
  const [showNewMessageModal, setShowNewMessageModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedClass, setSelectedClass] = useState('all')
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [newLessonData, setNewLessonData] = useState({})
  const [newMessageData, setNewMessageData] = useState({})

  const unreadCount = notifications.filter(n => !n.read).length

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications)
    setShowProfileDropdown(false)
  }

  const handleProfileClick = () => {
    setShowProfileDropdown(!showProfileDropdown)
    setShowNotifications(false)
  }

  const handleViewProfile = () => {
    setShowProfileModal(true)
    setShowProfileDropdown(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleNewLesson = () => {
    setShowNewLessonModal(true)
  }

  const handleNewMessage = () => {
    setShowNewMessageModal(true)
  }

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    )
  }

  const getActivityIcon = (type) => {
    switch (type) {
      case 'lesson': return <BookOpen size={20} />
      case 'feedback': return <MessageSquare size={20} />
      case 'achievement': return <Award size={20} />
      case 'assignment': return <CheckCircle size={20} />
      default: return <CheckCircle size={20} />
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#ff3b30'
      case 'medium': return '#ff9500'
      case 'low': return '#34c759'
      default: return 'rgba(255, 255, 255, 0.5)'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'ahead': return '#34c759'
      case 'on-track': return '#007aff'
      case 'behind': return '#ff9500'
      default: return 'rgba(255, 255, 255, 0.5)'
    }
  }

  // Render different page content based on active nav item
  const renderPageContent = () => {
    switch (activeNavItem) {
      case 'dashboard':
        return renderDashboardContent()
      case 'classes':
        return renderClassesContent()
      case 'lessons':
        return renderLessonsContent()
      case 'students':
        return renderStudentsContent()
      case 'performance':
        return renderPerformanceContent()
      case 'reports':
        return renderReportsContent()
      case 'analytics':
        return renderAnalyticsContent()
      case 'messages':
        return renderMessagesContent()
      case 'feedback':
        return renderFeedbackContent()
      default:
        return renderDashboardContent()
    }
  }

  const renderDashboardContent = () => (
    <>
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <h1>Welcome back, {user?.name?.split(' ')[0] || 'Sarah'}!</h1>
          <p>Here's your teaching performance overview</p>
        </div>
        <div className="welcome-actions">
          <button className="action-btn secondary" onClick={handleViewProfile}>
            <Eye size={20} />
            View Profile
          </button>
          <button className="action-btn primary" onClick={handleNewLesson}>
            <Plus size={20} />
            New Lesson Plan
          </button>
        </div>
      </div>

      {/* Performance Cards */}
      <div className="performance-cards">
        <div className="performance-card">
          <div className="card-icon">
            <TrendingUp size={24} />
          </div>
          <div className="card-content">
            <div className="card-value">
              <span className="value">{TEACHER_DATA.performance.overall.score}%</span>
              <span className={`change ${TEACHER_DATA.performance.overall.trend}`}>
                +{TEACHER_DATA.performance.overall.change}%
              </span>
            </div>
            <div className="card-label">{TEACHER_DATA.performance.overall.label}</div>
          </div>
        </div>

        <div className="performance-card">
          <div className="card-icon">
            <Users size={24} />
          </div>
          <div className="card-content">
            <div className="card-value">
              <span className="value">{TEACHER_DATA.performance.students.count}</span>
              <span className={`change ${TEACHER_DATA.performance.students.trend}`}>
                +{TEACHER_DATA.performance.students.change}
              </span>
            </div>
            <div className="card-label">{TEACHER_DATA.performance.students.label}</div>
          </div>
        </div>

        <div className="performance-card">
          <div className="card-icon">
            <BookOpen size={24} />
          </div>
          <div className="card-content">
            <div className="card-value">
              <span className="value">{TEACHER_DATA.performance.lessonPlans.count}</span>
              <span className={`change ${TEACHER_DATA.performance.lessonPlans.trend}`}>
                +{TEACHER_DATA.performance.lessonPlans.change}
              </span>
            </div>
            <div className="card-label">{TEACHER_DATA.performance.lessonPlans.label}</div>
          </div>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Performance Chart */}
        <div className="dashboard-card chart-card">
          <div className="card-header">
            <h3>Performance Trends</h3>
            <BarChart3 size={20} />
          </div>
          <div className="chart-container">
            <Line data={TEACHER_DATA.performanceChart} options={chartOptions} />
          </div>
        </div>

        {/* Recent Activities */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Recent Activities</h3>
            <Clock size={20} />
          </div>
          <div className="activities-list">
            {TEACHER_DATA.recentActivities.map(activity => (
              <div key={activity.id} className="activity-item">
                <div className="activity-icon">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="activity-content">
                  <p>{activity.title}</p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Upcoming Tasks</h3>
            <Calendar size={20} />
          </div>
          <div className="tasks-list">
            {TEACHER_DATA.upcomingTasks.map(task => (
              <div key={task.id} className="task-item">
                <div className="task-content">
                  <h4>{task.title}</h4>
                  <p>Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                </div>
                <div 
                  className="task-priority"
                  style={{ backgroundColor: getPriorityColor(task.priority) }}
                ></div>
              </div>
            ))}
          </div>
        </div>

        {/* Goals Progress */}
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Goals Progress</h3>
            <Target size={20} />
          </div>
          <div className="goals-list">
            {TEACHER_DATA.goals.map(goal => (
              <div key={goal.id} className="goal-item">
                <div className="goal-content">
                  <h4>{goal.title}</h4>
                  <p>Target: {goal.target}</p>
                </div>
                <div className="goal-progress">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ 
                        width: `${goal.progress}%`,
                        backgroundColor: getStatusColor(goal.status)
                      }}
                    ></div>
                  </div>
                  <span className="progress-text">{goal.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Classes Overview */}
        <div className="dashboard-card classes-card">
          <div className="card-header">
            <h3>My Classes</h3>
            <Users size={20} />
          </div>
          <div className="classes-list">
            {TEACHER_DATA.classes.map(classItem => (
              <div key={classItem.id} className="class-item">
                <div className="class-info">
                  <h4>{classItem.name}</h4>
                  <p>{classItem.students} students • {classItem.room}</p>
                  <span className="class-time">{classItem.time}</span>
                </div>
                <div className="class-actions">
                  <button className="class-btn">View</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )

  const renderClassesContent = () => (
    <div className="page-content">
      <div className="page-header">
        <h2>My Classes</h2>
        <div className="page-actions">
          <button className="action-btn secondary">
            <Download size={20} />
            Export
          </button>
          <button className="action-btn primary">
            <Plus size={20} />
            Add Class
          </button>
        </div>
      </div>
      
      <div className="classes-grid">
        {CLASSES_DATA.map(classItem => (
          <div key={classItem.id} className="class-card">
            <div className="class-card-header">
              <h3>{classItem.name}</h3>
              <div className="class-actions">
                <button className="icon-btn">
                  <Edit size={16} />
                </button>
                <button className="icon-btn">
                  <Eye size={16} />
                </button>
              </div>
            </div>
            <div className="class-card-content">
              <div className="class-info-grid">
                <div className="info-item">
                  <span className="info-label">Students</span>
                  <span className="info-value">{classItem.students}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Room</span>
                  <span className="info-value">{classItem.room}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Schedule</span>
                  <span className="info-value">{classItem.schedule}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Avg Grade</span>
                  <span className="info-value">{classItem.averageGrade}%</span>
                </div>
              </div>
              <div className="class-stats">
                <div className="stat">
                  <span className="stat-label">Attendance</span>
                  <div className="stat-bar">
                    <div className="stat-fill" style={{ width: `${classItem.attendance}%` }}></div>
                  </div>
                  <span className="stat-value">{classItem.attendance}%</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderLessonsContent = () => (
    <div className="page-content">
      <div className="page-header">
        <h2>Lesson Plans</h2>
        <div className="page-actions">
          <div className="search-bar">
            <Search size={20} />
            <input 
              type="text" 
              placeholder="Search lessons..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="action-btn secondary">
            <Filter size={20} />
            Filter
          </button>
          <button className="action-btn primary" onClick={handleNewLesson}>
            <Plus size={20} />
            New Lesson
          </button>
        </div>
      </div>
      
      <div className="lessons-list">
        {LESSON_PLANS_DATA.map(lesson => (
          <div key={lesson.id} className="lesson-card">
            <div className="lesson-header">
              <div className="lesson-info">
                <h3>{lesson.title}</h3>
                <p>{lesson.subject} • {lesson.grade} • {lesson.duration}</p>
              </div>
              <div className="lesson-actions">
                <span className={`status-badge ${lesson.status}`}>{lesson.status}</span>
                <button className="icon-btn">
                  <Edit size={16} />
                </button>
                <button className="icon-btn">
                  <Eye size={16} />
                </button>
                <button className="icon-btn">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <div className="lesson-content">
              <div className="lesson-objectives">
                <h4>Objectives:</h4>
                <ul>
                  {lesson.objectives.map((obj, index) => (
                    <li key={index}>{obj}</li>
                  ))}
                </ul>
              </div>
              <div className="lesson-materials">
                <h4>Materials:</h4>
                <div className="materials-list">
                  {lesson.materials.map((material, index) => (
                    <span key={index} className="material-tag">{material}</span>
                  ))}
                </div>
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
        <h2>Students</h2>
        <div className="page-actions">
          <div className="search-bar">
            <Search size={20} />
            <input 
              type="text" 
              placeholder="Search students..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            value={selectedClass} 
            onChange={(e) => setSelectedClass(e.target.value)}
            className="class-filter"
          >
            <option value="all">All Classes</option>
            {CLASSES_DATA.map(cls => (
              <option key={cls.id} value={cls.name}>{cls.name}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="students-grid">
        {STUDENTS_DATA.map(student => (
          <div key={student.id} className="student-card">
            <div className="student-header">
              <img src={student.avatar} alt={student.name} className="student-avatar" />
              <div className="student-info">
                <h3>{student.name}</h3>
                <p>{student.grade} • {student.classes.join(', ')}</p>
              </div>
              <div className={`performance-indicator ${student.performance}`}></div>
            </div>
            <div className="student-stats">
              <div className="stat-item">
                <span className="stat-label">Grade</span>
                <span className="stat-value">{student.currentGrade}%</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Attendance</span>
                <span className="stat-value">{student.attendance}%</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Assignments</span>
                <span className="stat-value">{student.assignments.completed}/{student.assignments.total}</span>
              </div>
            </div>
            <div className="student-actions">
              <button className="action-btn secondary" onClick={() => setSelectedStudent(student)}>
                <Eye size={16} />
                View Details
              </button>
              <button className="action-btn primary" onClick={handleNewMessage}>
                <Send size={16} />
                Message
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderPerformanceContent = () => (
    <div className="page-content">
      <div className="page-header">
        <h2>Performance Analytics</h2>
        <div className="page-actions">
          <button className="action-btn secondary">
            <Download size={20} />
            Export Report
          </button>
        </div>
      </div>
      
      <div className="performance-overview">
        <div className="performance-cards">
          {Object.entries(PERFORMANCE_DATA.classAverages).map(([className, average]) => (
            <div key={className} className="performance-card">
              <div className="card-icon">
                <BarChart3 size={24} />
              </div>
              <div className="card-content">
                <div className="card-value">
                  <span className="value">{average}%</span>
                </div>
                <div className="card-label">{className} Average</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="improvement-areas">
          <h3>Areas for Improvement</h3>
          {PERFORMANCE_DATA.improvementAreas.map((area, index) => (
            <div key={index} className="improvement-item">
              <div className="improvement-info">
                <span className="area-name">{area.area}</span>
                <span className="area-score">Current: {area.score}% | Target: {area.target}%</span>
              </div>
              <div className="improvement-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${(area.score / area.target) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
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
      
      <div className="reports-list">
        {REPORTS_DATA.map(report => (
          <div key={report.id} className="report-card">
            <div className="report-header">
              <div className="report-info">
                <h3>{report.title}</h3>
                <p>{report.type} • {new Date(report.date).toLocaleDateString()}</p>
              </div>
              <div className="report-actions">
                <span className={`status-badge ${report.status}`}>{report.status}</span>
                <button className="icon-btn">
                  <Download size={16} />
                </button>
                <button className="icon-btn">
                  <Eye size={16} />
                </button>
              </div>
            </div>
            <div className="report-summary">
              <p>{report.summary}</p>
            </div>
          </div>
        ))}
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
            <h3>Student Engagement</h3>
            <TrendingUp size={20} />
          </div>
          <div className="chart-container">
            <Line data={TEACHER_DATA.performanceChart} options={chartOptions} />
          </div>
        </div>
        
        <div className="analytics-card">
          <div className="card-header">
            <h3>Class Performance</h3>
            <BarChart3 size={20} />
          </div>
          <div className="performance-breakdown">
            {Object.entries(PERFORMANCE_DATA.classAverages).map(([className, average]) => (
              <div key={className} className="performance-item">
                <span className="class-name">{className}</span>
                <div className="performance-bar">
                  <div className="bar-fill" style={{ width: `${average}%` }}></div>
                </div>
                <span className="performance-value">{average}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const renderMessagesContent = () => (
    <div className="page-content">
      <div className="page-header">
        <h2>Messages</h2>
        <div className="page-actions">
          <div className="search-bar">
            <Search size={20} />
            <input 
              type="text" 
              placeholder="Search messages..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="action-btn primary" onClick={handleNewMessage}>
            <Plus size={20} />
            New Message
          </button>
        </div>
      </div>
      
      <div className="messages-list">
        {MESSAGES_DATA.map(message => (
          <div key={message.id} className={`message-card ${!message.read ? 'unread' : ''}`}>
            <div className="message-header">
              <div className="message-info">
                <h3>{message.from}</h3>
                <span className="message-date">{new Date(message.date).toLocaleDateString()}</span>
              </div>
              <div className="message-actions">
                <span className={`priority-badge ${message.priority}`}>{message.priority}</span>
                <button className="icon-btn">
                  <Star size={16} />
                </button>
              </div>
            </div>
            <div className="message-content">
              <h4>{message.subject}</h4>
              <p>{message.preview}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderFeedbackContent = () => (
    <div className="page-content">
      <div className="page-header">
        <h2>Feedback</h2>
        <div className="page-actions">
          <div className="search-bar">
            <Search size={20} />
            <input 
              type="text" 
              placeholder="Search feedback..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select className="feedback-filter">
            <option value="all">All Feedback</option>
            <option value="student">Student Feedback</option>
            <option value="admin">Admin Feedback</option>
            <option value="parent">Parent Feedback</option>
          </select>
          <button className="action-btn primary">
            <Plus size={20} />
            Request Feedback
          </button>
        </div>
      </div>
      
      <div className="feedback-overview">
        {/* Feedback Summary Cards */}
        <div className="feedback-stats">
          <div className="stat-card">
            <div className="stat-value">4.8</div>
            <div className="stat-label">Average Rating</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{FEEDBACK_DATA.length}</div>
            <div className="stat-label">Total Reviews</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">95%</div>
            <div className="stat-label">Positive Feedback</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">12</div>
            <div className="stat-label">This Month</div>
          </div>
        </div>
        
        {/* Feedback Categories */}
        <div className="feedback-categories">
          <h3>Feedback Categories</h3>
          <div className="categories-grid">
            <div className="category-card">
              <div className="category-icon">
                <BookOpen size={24} />
              </div>
              <div className="category-content">
                <h4>Teaching Methods</h4>
                <div className="category-rating">
                  <div className="rating-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="#ffd700" color="#ffd700" />
                    ))}
                  </div>
                  <span className="rating-value">4.9</span>
                </div>
                <p>Excellent explanations and engaging delivery</p>
              </div>
            </div>
            
            <div className="category-card">
              <div className="category-icon">
                <Users size={24} />
              </div>
              <div className="category-content">
                <h4>Student Engagement</h4>
                <div className="category-rating">
                  <div className="rating-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill={i < 4 ? "#ffd700" : "none"} color="#ffd700" />
                    ))}
                  </div>
                  <span className="rating-value">4.7</span>
                </div>
                <p>Great at keeping students interested and participating</p>
              </div>
            </div>
            
            <div className="category-card">
              <div className="category-icon">
                <MessageSquare size={24} />
              </div>
              <div className="category-content">
                <h4>Communication</h4>
                <div className="category-rating">
                  <div className="rating-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="#ffd700" color="#ffd700" />
                    ))}
                  </div>
                  <span className="rating-value">5.0</span>
                </div>
                <p>Clear communication with students and parents</p>
              </div>
            </div>
            
            <div className="category-card">
              <div className="category-icon">
                <Target size={24} />
              </div>
              <div className="category-content">
                <h4>Goal Achievement</h4>
                <div className="category-rating">
                  <div className="rating-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill={i < 4 ? "#ffd700" : "none"} color="#ffd700" />
                    ))}
                  </div>
                  <span className="rating-value">4.8</span>
                </div>
                <p>Helps students achieve their learning objectives</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Recent Feedback */}
        <div className="feedback-list">
          <h3>Recent Feedback</h3>
          {FEEDBACK_DATA.map(feedback => (
            <div key={feedback.id} className="feedback-card">
              <div className="feedback-header">
                <div className="feedback-info">
                  <div className="feedback-author">
                    <h4>{feedback.from}</h4>
                    <span className="feedback-type">{feedback.type}</span>
                  </div>
                  {feedback.class && <span className="feedback-class">{feedback.class}</span>}
                </div>
                <div className="feedback-rating">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      fill={i < feedback.rating ? '#ffd700' : 'none'}
                      color={i < feedback.rating ? '#ffd700' : '#666'}
                    />
                  ))}
                  <span className="rating-number">({feedback.rating}/5)</span>
                </div>
              </div>
              <div className="feedback-content">
                <p>{feedback.comment}</p>
                <div className="feedback-footer">
                  <span className="feedback-date">{new Date(feedback.date).toLocaleDateString()}</span>
                  <div className="feedback-actions">
                    <button className="feedback-action-btn">
                      <MessageSquare size={14} />
                      Reply
                    </button>
                    <button className="feedback-action-btn">
                      <Star size={14} />
                      Save
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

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

  const sidebarNavItems = [
    {
      section: 'Main',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: <Home size={20} />, active: true },
        { id: 'classes', label: 'My Classes', icon: <Users size={20} /> },
        { id: 'lessons', label: 'Lesson Plans', icon: <BookOpen size={20} /> },
        { id: 'students', label: 'Students', icon: <GraduationCap size={20} /> },
      ]
    },
    {
      section: 'Analytics',
      items: [
        { id: 'performance', label: 'Performance', icon: <BarChart3 size={20} /> },
        { id: 'reports', label: 'Reports', icon: <FileText size={20} /> },
        { id: 'analytics', label: 'Analytics', icon: <PieChart size={20} /> },
      ]
    },
    {
      section: 'Communication',
      items: [
        { id: 'messages', label: 'Messages', icon: <Mail size={20} /> },
        { id: 'feedback', label: 'Feedback', icon: <MessageSquare size={20} /> },
      ]
    }
  ]

  return (
    <div className="teacher-dashboard">
      {/* Sidebar */}
      <div className="dashboard-sidebar">
        <div className="sidebar-header">
          <a href="/" className="sidebar-logo">
            <div className="logo-icon">
              <GraduationCap size={20} />
            </div>
            <span>GuruTrack</span>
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
            <h1 className="header-title">Dashboard</h1>
            
            <div className="header-actions">
              <div className="notification-container">
                <button 
                  className="notification-btn"
                  onClick={handleNotificationClick}
                >
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="notification-badge">{unreadCount}</span>
                  )}
                </button>
                
                {showNotifications && (
                  <div className="notifications-dropdown">
                    <div className="notifications-header">
                      <h3>Notifications</h3>
                    </div>
                    <div className="notifications-list">
                      {notifications.map(notification => (
                        <div 
                          key={notification.id}
                          className={`notification-item ${!notification.read ? 'unread' : ''}`}
                          onClick={() => markAsRead(notification.id)}
                        >
                          <div className="notification-content">
                            <h4>{notification.title}</h4>
                            <p>{notification.message}</p>
                            <span className="notification-time">{notification.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="profile-container">
                <div className="user-profile" onClick={handleProfileClick}>
                  <img 
                    src={user?.avatar || TEACHER_DATA.profile.avatar} 
                    alt={user?.name || TEACHER_DATA.profile.name}
                    className="user-avatar"
                  />
                  <div className="user-info">
                    <span className="user-name">{user?.name || TEACHER_DATA.profile.name}</span>
                    <span className="user-role">{user?.role || TEACHER_DATA.profile.role}</span>
                  </div>
                  <ChevronDown size={16} />
                </div>
                
                {showProfileDropdown && (
                  <div className="profile-dropdown">
                    <button className="profile-menu-item" onClick={handleViewProfile}>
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

      {/* Profile Modal */}
      {showProfileModal && (
        <div className="profile-modal-overlay" onClick={() => setShowProfileModal(false)}>
          <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
            <div className="profile-modal-header">
              <h2>Profile Details</h2>
              <button className="close-btn" onClick={() => setShowProfileModal(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="profile-details">
              <div className="profile-avatar-section">
                <img 
                  src={user?.avatar || TEACHER_DATA.profile.avatar} 
                  alt={user?.name || TEACHER_DATA.profile.name}
                  className="profile-avatar-large"
                />
                <div>
                  <h3 style={{ color: '#ffffff', margin: '0 0 8px 0' }}>
                    {user?.name || TEACHER_DATA.profile.name}
                  </h3>
                  <p style={{ color: 'rgba(255, 255, 255, 0.7)', margin: 0 }}>
                    {user?.role || TEACHER_DATA.profile.role}
                  </p>
                </div>
              </div>
              
              <div className="profile-info-section">
                <div className="info-item">
                  <span className="info-label">Email</span>
                  <span className="info-value">{user?.email || TEACHER_DATA.profile.email}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Department</span>
                  <span className="info-value">{TEACHER_DATA.profile.department}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Experience</span>
                  <span className="info-value">{TEACHER_DATA.profile.experience}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Join Date</span>
                  <span className="info-value">
                    {new Date(TEACHER_DATA.profile.joinDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Subjects</span>
                  <span className="info-value">{TEACHER_DATA.profile.subjects.join(', ')}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Grades</span>
                  <span className="info-value">{TEACHER_DATA.profile.grades.join(', ')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Lesson Plan Modal */}
      {showNewLessonModal && (
        <div className="modal-overlay" onClick={() => setShowNewLessonModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create New Lesson Plan</h2>
              <button className="close-btn" onClick={() => setShowNewLessonModal(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="modal-content">
              <form className="lesson-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Lesson Title</label>
                    <input 
                      type="text" 
                      placeholder="Enter lesson title"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <select className="form-select">
                      <option value="">Select subject</option>
                      <option value="algebra">Algebra II</option>
                      <option value="geometry">Geometry</option>
                      <option value="calculus">Calculus</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Grade Level</label>
                    <select className="form-select">
                      <option value="">Select grade</option>
                      <option value="9">9th Grade</option>
                      <option value="10">10th Grade</option>
                      <option value="11">11th Grade</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Duration</label>
                    <input 
                      type="text" 
                      placeholder="e.g., 50 minutes"
                      className="form-input"
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Learning Objectives</label>
                  <textarea 
                    placeholder="List the learning objectives for this lesson..."
                    className="form-textarea"
                    rows="4"
                  ></textarea>
                </div>
                
                <div className="form-group">
                  <label>Materials Needed</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Whiteboard, Calculator, Worksheets"
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <label>Lesson Activities</label>
                  <textarea 
                    placeholder="Describe the lesson activities and timeline..."
                    className="form-textarea"
                    rows="6"
                  ></textarea>
                </div>
              </form>
            </div>
            
            <div className="modal-footer">
              <button className="action-btn secondary" onClick={() => setShowNewLessonModal(false)}>
                Cancel
              </button>
              <button className="action-btn primary">
                <Save size={20} />
                Save Lesson Plan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Message Modal */}
      {showNewMessageModal && (
        <div className="modal-overlay" onClick={() => setShowNewMessageModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>New Message</h2>
              <button className="close-btn" onClick={() => setShowNewMessageModal(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="modal-content">
              <form className="message-form">
                <div className="form-group">
                  <label>To</label>
                  <select className="form-select">
                    <option value="">Select recipient</option>
                    <option value="parent">Parent</option>
                    <option value="student">Student</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Subject</label>
                  <input 
                    type="text" 
                    placeholder="Enter message subject"
                    className="form-input"
                  />
                </div>
                
                <div className="form-group">
                  <label>Message</label>
                  <textarea 
                    placeholder="Type your message here..."
                    className="form-textarea"
                    rows="8"
                  ></textarea>
                </div>
                
                <div className="form-group">
                  <label>Priority</label>
                  <select className="form-select">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </form>
            </div>
            
            <div className="modal-footer">
              <button className="action-btn secondary" onClick={() => setShowNewMessageModal(false)}>
                Cancel
              </button>
              <button className="action-btn primary">
                <Send size={20} />
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Student Details Modal */}
      {selectedStudent && (
        <div className="modal-overlay" onClick={() => setSelectedStudent(null)}>
          <div className="modal large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedStudent.name} - Student Details</h2>
              <button className="close-btn" onClick={() => setSelectedStudent(null)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="modal-content">
              <div className="student-details">
                <div className="student-profile">
                  <img src={selectedStudent.avatar} alt={selectedStudent.name} className="student-avatar-large" />
                  <div className="student-info-detailed">
                    <h3>{selectedStudent.name}</h3>
                    <p>{selectedStudent.email}</p>
                    <p>{selectedStudent.grade} • {selectedStudent.classes.join(', ')}</p>
                  </div>
                </div>
                
                <div className="student-stats-detailed">
                  <div className="stat-card">
                    <div className="stat-value">{selectedStudent.currentGrade}%</div>
                    <div className="stat-label">Current Grade</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">{selectedStudent.attendance}%</div>
                    <div className="stat-label">Attendance</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">{selectedStudent.assignments.completed}/{selectedStudent.assignments.total}</div>
                    <div className="stat-label">Assignments</div>
                  </div>
                </div>
                
                <div className="student-notes">
                  <h4>Teacher Notes</h4>
                  <p>{selectedStudent.notes}</p>
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button className="action-btn secondary" onClick={() => setSelectedStudent(null)}>
                Close
              </button>
              <button className="action-btn primary" onClick={handleNewMessage}>
                <Send size={20} />
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TeacherDashboard