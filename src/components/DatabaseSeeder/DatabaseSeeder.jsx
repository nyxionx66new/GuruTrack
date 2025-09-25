import React, { useState } from 'react'
import { Database, Play, CheckCircle, AlertTriangle, Info, X, Wifi, WifiOff } from 'lucide-react'
import { seedService } from '../../services/seedService'
import './DatabaseSeeder.css'

const DatabaseSeeder = ({ onClose }) => {
  const [isSeeding, setIsSeeding] = useState(false)
  const [isChecking, setIsChecking] = useState(false)
  const [seedResult, setSeedResult] = useState(null)
  const [error, setError] = useState(null)
  const [connectionStatus, setConnectionStatus] = useState(null)

  const checkConnection = async () => {
    setIsChecking(true)
    try {
      const status = await seedService.checkFirebaseConnection()
      setConnectionStatus(status)
    } catch (err) {
      setConnectionStatus({ connected: false, error: err.message })
    } finally {
      setIsChecking(false)
    }
  }

  const handleSeedDatabase = async () => {
    // First check connection
    await checkConnection()
    
    setIsSeeding(true)
    setError(null)
    setSeedResult(null)

    try {
      const result = await seedService.seedDatabase()
      setSeedResult(result)
    } catch (err) {
      console.error('Seeding error:', err)
      setError(err.message || 'An unknown error occurred during seeding')
    } finally {
      setIsSeeding(false)
    }
  }

  // Check connection on component mount
  React.useEffect(() => {
    checkConnection()
  }, [])

  return (
    <div className="modal-overlay">
      <div className="seeder-modal">
        <div className="modal-header">
          <div className="header-content">
            <Database size={24} />
            <h2>Database Seeding</h2>
          </div>
          <button className="close-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {/* Connection Status */}
          {connectionStatus && (
            <div className={`info-section ${connectionStatus.connected ? 'success' : 'error'}`}>
              {connectionStatus.connected ? <Wifi size={20} /> : <WifiOff size={20} />}
              <div>
                <h4>Firebase Connection: {connectionStatus.connected ? 'Connected' : 'Disconnected'}</h4>
                {!connectionStatus.connected && (
                  <p style={{ color: '#dc2626', fontSize: '14px' }}>
                    Error: {connectionStatus.error}
                  </p>
                )}
              </div>
            </div>
          )}

          {!seedResult && !error && (
            <div className="seeding-info">
              <div className="info-section">
                <Info size={20} />
                <div>
                  <h3>Initialize Database with Sample Data</h3>
                  <p>This will create sample data including:</p>
                </div>
              </div>

              <ul className="seed-items">
                <li>✅ Default admin account (admin@gurutrack.com)</li>
                <li>✅ Sample teacher accounts</li>
                <li>✅ Sample classes and students</li>
                <li>✅ Lesson plans and performance data</li>
                <li>✅ Sample messages and feedback</li>
              </ul>

              <div className="warning-section">
                <AlertTriangle size={20} />
                <div>
                  <h4>Important Notes:</h4>
                  <ul>
                    <li>This should only be done on a fresh database</li>
                    <li>Existing data will not be affected</li>
                    <li>Sample accounts will have default passwords</li>
                    <li>You can create additional users after seeding</li>
                    <li>If accounts already exist, they will be skipped</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {seedResult && (
            <div className="success-result">
              <CheckCircle size={48} />
              <h3>Database Seeded Successfully!</h3>
              
              <div className="credentials-section">
                <h4>Default Admin Account:</h4>
                <div className="credential-item">
                  <span>Email:</span>
                  <code>admin@gurutrack.com</code>
                </div>
                <div className="credential-item">
                  <span>Password:</span>
                  <code>Admin@123</code>
                </div>
                
                <h4>Sample Teacher Accounts:</h4>
                {seedResult.teacherCredentials?.map((teacher, index) => (
                  <div key={index} className="teacher-credential">
                    <div className="credential-item">
                      <span>Email:</span>
                      <code>{teacher.email}</code>
                    </div>
                    <div className="credential-item">
                      <span>Password:</span>
                      <code>{teacher.password}</code>
                    </div>
                  </div>
                ))}
              </div>

              <div className="result-stats">
                <p>Created {seedResult.createdUsers} user accounts</p>
                <p>Added sample classes, students, and lesson plans</p>
                <p>Initialized performance and feedback data</p>
                {seedResult.accounts && (
                  <div style={{ marginTop: '16px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                    <p>Created accounts:</p>
                    {seedResult.accounts.map((account, index) => (
                      <p key={index}>• {account.email} ({account.userType})</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {error && (
            <div className="error-result">
              <AlertTriangle size={48} />
              <h3>Seeding Failed</h3>
              <p className="error-message">{error}</p>
              <div className="error-suggestions">
                <h4>Possible Solutions:</h4>
                <ul>
                  <li>Check your Firebase configuration</li>
                  <li>Verify Firestore security rules allow admin operations</li>
                  <li>Ensure you have proper Firebase project permissions</li>
                  <li>Check browser console for detailed error messages</li>
                  <li>Make sure you have internet connection</li>
                  <li>Try refreshing the page and trying again</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          {!seedResult && !error && (
            <>
              <button 
                className="btn btn-secondary" 
                onClick={checkConnection}
                disabled={isChecking}
              >
                {isChecking ? 'Checking...' : 'Test Connection'}
              </button>
              <button className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button 
                className="btn btn-primary" 
                onClick={handleSeedDatabase}
                disabled={isSeeding || (connectionStatus && !connectionStatus.connected)}
                data-testid="seed-database-btn"
              >
                {isSeeding ? (
                  <>
                    <div className="spinner"></div>
                    Seeding Database...
                  </>
                ) : (
                  <>
                    <Play size={20} />
                    Seed Database
                  </>
                )}
              </button>
            </>
          )}

          {(seedResult || error) && (
            <>
              {error && (
                <button 
                  className="btn btn-secondary" 
                  onClick={() => {
                    setError(null)
                    setSeedResult(null)
                    checkConnection()
                  }}
                >
                  Try Again
                </button>
              )}
              <button className="btn btn-primary" onClick={onClose}>
                Close
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default DatabaseSeeder