import React, { useState } from 'react'
import { 
  Settings, 
  Database, 
  Users, 
  Shield, 
  Bell, 
  Palette,
  Download,
  Upload,
  RefreshCw,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'
import DatabaseSeeder from '../DatabaseSeeder/DatabaseSeeder'
import './AdminSettings.css'

const AdminSettings = () => {
  const [showSeeder, setShowSeeder] = useState(false)
  const [activeSection, setActiveSection] = useState('general')

  const settingSections = [
    { id: 'general', label: 'General', icon: <Settings size={20} /> },
    { id: 'database', label: 'Database', icon: <Database size={20} /> },
    { id: 'users', label: 'User Management', icon: <Users size={20} /> },
    { id: 'security', label: 'Security', icon: <Shield size={20} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={20} /> },
    { id: 'appearance', label: 'Appearance', icon: <Palette size={20} /> }
  ]

  const renderGeneralSettings = () => (
    <div className="settings-section">
      <h3>General Settings</h3>
      <div className="setting-item">
        <div className="setting-info">
          <h4>School Name</h4>
          <p>The name of your educational institution</p>
        </div>
        <input 
          type="text" 
          className="setting-input" 
          defaultValue="Demo School"
          placeholder="Enter school name"
        />
      </div>
      
      <div className="setting-item">
        <div className="setting-info">
          <h4>Academic Year</h4>
          <p>Current academic year for the system</p>
        </div>
        <select className="setting-select">
          <option>2024-2025</option>
          <option>2025-2026</option>
        </select>
      </div>
      
      <div className="setting-item">
        <div className="setting-info">
          <h4>Time Zone</h4>
          <p>Default time zone for the application</p>
        </div>
        <select className="setting-select">
          <option>UTC-5 (Eastern Time)</option>
          <option>UTC-6 (Central Time)</option>
          <option>UTC-7 (Mountain Time)</option>
          <option>UTC-8 (Pacific Time)</option>
        </select>
      </div>
    </div>
  )

  const renderDatabaseSettings = () => (
    <div className="settings-section">
      <h3>Database Management</h3>
      
      <div className="setting-card">
        <div className="card-header">
          <Database size={24} />
          <div>
            <h4>Database Initialization</h4>
            <p>Set up your database with sample data for testing</p>
          </div>
        </div>
        <div className="card-actions">
          <button 
            className="btn btn-primary"
            onClick={() => setShowSeeder(true)}
            data-testid="open-seeder-btn"
          >
            <Upload size={16} />
            Seed Database
          </button>
        </div>
      </div>

      <div className="setting-card">
        <div className="card-header">
          <Download size={24} />
          <div>
            <h4>Data Export</h4>
            <p>Export your data for backup or migration purposes</p>
          </div>
        </div>
        <div className="card-actions">
          <button className="btn btn-secondary">
            <Download size={16} />
            Export Data
          </button>
        </div>
      </div>

      <div className="setting-card warning">
        <div className="card-header">
          <AlertTriangle size={24} />
          <div>
            <h4>Database Reset</h4>
            <p>Reset all data - use with extreme caution</p>
          </div>
        </div>
        <div className="card-actions">
          <button className="btn btn-danger" disabled>
            <RefreshCw size={16} />
            Reset Database
          </button>
        </div>
      </div>
    </div>
  )

  const renderUserSettings = () => (
    <div className="settings-section">
      <h3>User Management Settings</h3>
      
      <div className="setting-item">
        <div className="setting-info">
          <h4>Default User Role</h4>
          <p>Default role assigned to new users</p>
        </div>
        <select className="setting-select">
          <option>Teacher</option>
          <option>Admin</option>
        </select>
      </div>

      <div className="setting-item">
        <div className="setting-info">
          <h4>User Registration</h4>
          <p>Allow users to register themselves</p>
        </div>
        <label className="toggle">
          <input type="checkbox" defaultChecked={false} />
          <span className="toggle-slider"></span>
        </label>
      </div>

      <div className="setting-item">
        <div className="setting-info">
          <h4>Email Verification</h4>
          <p>Require email verification for new accounts</p>
        </div>
        <label className="toggle">
          <input type="checkbox" defaultChecked={true} />
          <span className="toggle-slider"></span>
        </label>
      </div>
    </div>
  )

  const renderSecuritySettings = () => (
    <div className="settings-section">
      <h3>Security Settings</h3>
      
      <div className="setting-item">
        <div className="setting-info">
          <h4>Password Requirements</h4>
          <p>Minimum password strength requirements</p>
        </div>
        <select className="setting-select">
          <option>Strong (8+ chars, mixed case, numbers, symbols)</option>
          <option>Medium (6+ chars, mixed case, numbers)</option>
          <option>Basic (6+ characters)</option>
        </select>
      </div>

      <div className="setting-item">
        <div className="setting-info">
          <h4>Session Timeout</h4>
          <p>Automatic logout after inactivity</p>
        </div>
        <select className="setting-select">
          <option>30 minutes</option>
          <option>1 hour</option>
          <option>4 hours</option>
          <option>8 hours</option>
        </select>
      </div>

      <div className="setting-item">
        <div className="setting-info">
          <h4>Two-Factor Authentication</h4>
          <p>Require 2FA for admin accounts</p>
        </div>
        <label className="toggle">
          <input type="checkbox" defaultChecked={false} />
          <span className="toggle-slider"></span>
        </label>
      </div>
    </div>
  )

  const renderNotificationSettings = () => (
    <div className="settings-section">
      <h3>Notification Settings</h3>
      
      <div className="setting-item">
        <div className="setting-info">
          <h4>Email Notifications</h4>
          <p>Send notifications via email</p>
        </div>
        <label className="toggle">
          <input type="checkbox" defaultChecked={true} />
          <span className="toggle-slider"></span>
        </label>
      </div>

      <div className="setting-item">
        <div className="setting-info">
          <h4>Push Notifications</h4>
          <p>Browser push notifications</p>
        </div>
        <label className="toggle">
          <input type="checkbox" defaultChecked={true} />
          <span className="toggle-slider"></span>
        </label>
      </div>

      <div className="setting-item">
        <div className="setting-info">
          <h4>Notification Frequency</h4>
          <p>How often to send digest emails</p>
        </div>
        <select className="setting-select">
          <option>Real-time</option>
          <option>Daily digest</option>
          <option>Weekly digest</option>
          <option>Never</option>
        </select>
      </div>
    </div>
  )

  const renderAppearanceSettings = () => (
    <div className="settings-section">
      <h3>Appearance Settings</h3>
      
      <div className="setting-item">
        <div className="setting-info">
          <h4>Default Theme</h4>
          <p>Default theme for new users</p>
        </div>
        <select className="setting-select">
          <option>Light</option>
          <option>Dark</option>
          <option>System</option>
        </select>
      </div>

      <div className="setting-item">
        <div className="setting-info">
          <h4>Brand Colors</h4>
          <p>Customize the application colors</p>
        </div>
        <div className="color-inputs">
          <div className="color-input">
            <label>Primary</label>
            <input type="color" defaultValue="#3b82f6" />
          </div>
          <div className="color-input">
            <label>Secondary</label>
            <input type="color" defaultValue="#64748b" />
          </div>
        </div>
      </div>

      <div className="setting-item">
        <div className="setting-info">
          <h4>Logo Upload</h4>
          <p>Custom logo for the application</p>
        </div>
        <button className="btn btn-secondary">
          <Upload size={16} />
          Upload Logo
        </button>
      </div>
    </div>
  )

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'general':
        return renderGeneralSettings()
      case 'database':
        return renderDatabaseSettings()
      case 'users':
        return renderUserSettings()
      case 'security':
        return renderSecuritySettings()
      case 'notifications':
        return renderNotificationSettings()
      case 'appearance':
        return renderAppearanceSettings()
      default:
        return renderGeneralSettings()
    }
  }

  return (
    <div className="admin-settings">
      <div className="settings-header">
        <h2>System Settings</h2>
        <p>Configure your GuruTrack application settings</p>
      </div>

      <div className="settings-content">
        <div className="settings-sidebar">
          <nav className="settings-nav">
            {settingSections.map(section => (
              <button
                key={section.id}
                className={`nav-item ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => setActiveSection(section.id)}
              >
                {section.icon}
                <span>{section.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="settings-main">
          {renderSectionContent()}
          
          <div className="settings-footer">
            <button className="btn btn-secondary">
              Reset to Defaults
            </button>
            <button className="btn btn-primary">
              <CheckCircle size={16} />
              Save Changes
            </button>
          </div>
        </div>
      </div>

      {showSeeder && (
        <DatabaseSeeder onClose={() => setShowSeeder(false)} />
      )}
    </div>
  )
}

export default AdminSettings