import React, { useState, useEffect } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  User, 
  Mail, 
  Lock,
  Building,
  AlertCircle,
  CheckCircle,
  X
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { userService } from '../../services/firebaseService'
import './AdminUserManagement.css'

const AdminUserManagement = () => {
  const { createUserAccount } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    userType: 'teacher',
    role: '',
    department: '',
    subjects: [],
    grades: [],
    experience: '',
    employeeId: ''
  })
  const [showPasswords, setShowPasswords] = useState({
    password: false,
    confirmPassword: false
  })
  const [formErrors, setFormErrors] = useState({})

  // Load users on component mount
  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = async () => {
    try {
      setLoading(true)
      const allUsers = await userService.getAllUsers()
      setUsers(allUsers)
    } catch (error) {
      setError('Failed to load users: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear field-specific error
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubjectsChange = (e) => {
    const subjects = e.target.value.split(',').map(s => s.trim()).filter(s => s)
    setFormData(prev => ({
      ...prev,
      subjects
    }))
  }

  const handleGradesChange = (e) => {
    const grades = e.target.value.split(',').map(g => g.trim()).filter(g => g)
    setFormData(prev => ({
      ...prev,
      grades
    }))
  }

  const validateForm = () => {
    const errors = {}
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Invalid email format'
    }
    
    if (!formData.password) {
      errors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters'
    }
    
    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }
    
    if (!formData.name.trim()) {
      errors.name = 'Name is required'
    }
    
    if (!formData.role.trim()) {
      errors.role = 'Role is required'
    }
    
    if (!formData.department.trim()) {
      errors.department = 'Department is required'
    }
    
    if (formData.userType === 'teacher') {
      if (formData.subjects.length === 0) {
        errors.subjects = 'At least one subject is required for teachers'
      }
      if (formData.grades.length === 0) {
        errors.grades = 'At least one grade is required for teachers'
      }
    }
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    try {
      setLoading(true)
      setError('')
      setSuccess('')
      
      const userData = {
        name: formData.name.trim(),
        userType: formData.userType,
        role: formData.role.trim(),
        department: formData.department.trim(),
        isActive: true
      }
      
      if (formData.userType === 'teacher') {
        userData.subjects = formData.subjects
        userData.grades = formData.grades
        userData.experience = formData.experience.trim()
        userData.employeeId = formData.employeeId.trim()
      }
      
      if (formData.userType === 'admin') {
        userData.permissions = ['create_users', 'manage_system', 'view_reports']
      }
      
      await createUserAccount(formData.email, formData.password, userData)
      
      setSuccess(`${formData.userType === 'teacher' ? 'Teacher' : 'Admin'} account created successfully!`)
      setShowCreateForm(false)
      setFormData({
        email: '',
        password: '',
        confirmPassword: '',
        name: '',
        userType: 'teacher',
        role: '',
        department: '',
        subjects: [],
        grades: [],
        experience: '',
        employeeId: ''
      })
      
      // Reload users
      await loadUsers()
      
    } catch (error) {
      setError('Failed to create user: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  // Filter users based on search and filter criteria
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.role?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = filterType === 'all' || user.userType === filterType
    
    return matchesSearch && matchesFilter
  })

  return (
    <div className="admin-user-management">
      <div className="management-header">
        <h2>User Management</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowCreateForm(true)}
          data-testid="create-user-btn"
        >
          <Plus size={20} />
          Create User
        </button>
      </div>

      {/* Success/Error Messages */}
      {success && (
        <div className="alert alert-success">
          <CheckCircle size={20} />
          {success}
          <button onClick={() => setSuccess('')}>
            <X size={16} />
          </button>
        </div>
      )}
      
      {error && (
        <div className="alert alert-error">
          <AlertCircle size={20} />
          {error}
          <button onClick={() => setError('')}>
            <X size={16} />
          </button>
        </div>
      )}

      {/* Search and Filter */}
      <div className="management-controls">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-box">
          <Filter size={20} />
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">All Users</option>
            <option value="teacher">Teachers</option>
            <option value="admin">Administrators</option>
          </select>
        </div>
      </div>

      {/* Users List */}
      <div className="users-list">
        {loading && !showCreateForm ? (
          <div className="loading-state">Loading users...</div>
        ) : (
          <div className="users-grid">
            {filteredUsers.map(user => (
              <div key={user.id} className="user-card">
                <div className="user-avatar">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} />
                  ) : (
                    <div className="avatar-placeholder">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                
                <div className="user-info">
                  <h4>{user.name}</h4>
                  <p className="user-role">{user.role}</p>
                  <p className="user-email">{user.email}</p>
                  <p className="user-department">{user.department}</p>
                  
                  <div className="user-badges">
                    <span className={`badge ${user.userType}`}>
                      {user.userType === 'teacher' ? <User size={14} /> : <Building size={14} />}
                      {user.userType}
                    </span>
                    <span className={`badge ${user.isActive ? 'active' : 'inactive'}`}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  
                  {user.userType === 'teacher' && user.subjects && (
                    <div className="user-subjects">
                      <small>Subjects: {user.subjects.join(', ')}</small>
                    </div>
                  )}
                </div>
                
                <div className="user-actions">
                  <button className="btn-icon" title="Edit User">
                    <Edit size={16} />
                  </button>
                  <button className="btn-icon" title="View Details">
                    <Eye size={16} />
                  </button>
                </div>
              </div>
            ))}
            
            {filteredUsers.length === 0 && !loading && (
              <div className="empty-state">
                <User size={48} />
                <p>No users found</p>
                <small>Try adjusting your search or filter criteria</small>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Create User Modal */}
      {showCreateForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Create New User</h3>
              <button 
                className="modal-close"
                onClick={() => setShowCreateForm(false)}
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="create-user-form">
              {/* User Type Selection */}
              <div className="form-group">
                <label>User Type</label>
                <div className="radio-group">
                  <label className={`radio-option ${formData.userType === 'teacher' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="userType"
                      value="teacher"
                      checked={formData.userType === 'teacher'}
                      onChange={handleInputChange}
                    />
                    <User size={20} />
                    Teacher
                  </label>
                  <label className={`radio-option ${formData.userType === 'admin' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="userType"
                      value="admin"
                      checked={formData.userType === 'admin'}
                      onChange={handleInputChange}
                    />
                    <Building size={20} />
                    Administrator
                  </label>
                </div>
              </div>
              
              {/* Basic Information */}
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={formErrors.name ? 'error' : ''}
                    data-testid="name-input"
                  />
                  {formErrors.name && <span className="error-text">{formErrors.name}</span>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <div className="input-with-icon">
                    <Mail size={20} />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={formErrors.email ? 'error' : ''}
                      data-testid="email-input"
                    />
                  </div>
                  {formErrors.email && <span className="error-text">{formErrors.email}</span>}
                </div>
              </div>
              
              {/* Password Fields */}
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="password">Password *</label>
                  <div className="input-with-icon">
                    <Lock size={20} />
                    <input
                      type={showPasswords.password ? 'text' : 'password'}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className={formErrors.password ? 'error' : ''}
                      data-testid="password-input"
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPasswords(prev => ({
                        ...prev,
                        password: !prev.password
                      }))}
                    >
                      {showPasswords.password ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {formErrors.password && <span className="error-text">{formErrors.password}</span>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password *</label>
                  <div className="input-with-icon">
                    <Lock size={20} />
                    <input
                      type={showPasswords.confirmPassword ? 'text' : 'password'}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className={formErrors.confirmPassword ? 'error' : ''}
                      data-testid="confirm-password-input"
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPasswords(prev => ({
                        ...prev,
                        confirmPassword: !prev.confirmPassword
                      }))}
                    >
                      {showPasswords.confirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {formErrors.confirmPassword && <span className="error-text">{formErrors.confirmPassword}</span>}
                </div>
              </div>
              
              {/* Role and Department */}
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="role">Role/Position *</label>
                  <input
                    type="text"
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    placeholder={formData.userType === 'teacher' ? 'e.g., Mathematics Teacher' : 'e.g., Principal'}
                    className={formErrors.role ? 'error' : ''}
                    data-testid="role-input"
                  />
                  {formErrors.role && <span className="error-text">{formErrors.role}</span>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="department">Department *</label>
                  <input
                    type="text"
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    placeholder={formData.userType === 'teacher' ? 'e.g., Mathematics' : 'e.g., Administration'}
                    className={formErrors.department ? 'error' : ''}
                    data-testid="department-input"
                  />
                  {formErrors.department && <span className="error-text">{formErrors.department}</span>}
                </div>
              </div>
              
              {/* Teacher-specific fields */}
              {formData.userType === 'teacher' && (
                <>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="subjects">Subjects (comma-separated) *</label>
                      <input
                        type="text"
                        id="subjects"
                        name="subjects"
                        value={formData.subjects.join(', ')}
                        onChange={handleSubjectsChange}
                        placeholder="e.g., Algebra, Geometry, Calculus"
                        className={formErrors.subjects ? 'error' : ''}
                        data-testid="subjects-input"
                      />
                      {formErrors.subjects && <span className="error-text">{formErrors.subjects}</span>}
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="grades">Grades (comma-separated) *</label>
                      <input
                        type="text"
                        id="grades"
                        name="grades"
                        value={formData.grades.join(', ')}
                        onChange={handleGradesChange}
                        placeholder="e.g., 9th Grade, 10th Grade"
                        className={formErrors.grades ? 'error' : ''}
                        data-testid="grades-input"
                      />
                      {formErrors.grades && <span className="error-text">{formErrors.grades}</span>}
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="experience">Years of Experience</label>
                      <input
                        type="text"
                        id="experience"
                        name="experience"
                        value={formData.experience}
                        onChange={handleInputChange}
                        placeholder="e.g., 5 years"
                        data-testid="experience-input"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="employeeId">Employee ID</label>
                      <input
                        type="text"
                        id="employeeId"
                        name="employeeId"
                        value={formData.employeeId}
                        onChange={handleInputChange}
                        placeholder="e.g., EMP001"
                        data-testid="employee-id-input"
                      />
                    </div>
                  </div>
                </>
              )}
              
              {/* Form Actions */}
              <div className="form-actions">
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setShowCreateForm(false)}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={loading}
                  data-testid="create-user-submit"
                >
                  {loading ? 'Creating...' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminUserManagement