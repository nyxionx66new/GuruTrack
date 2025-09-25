import React, { createContext, useContext, useState, useEffect } from 'react'
import { DEMO_ACCOUNTS, TEACHER_DATA, ADMIN_DATA } from '../config/mockData'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('gurutrack-user')
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser(userData)
        setIsAuthenticated(true)
      } catch (error) {
        localStorage.removeItem('gurutrack-user')
      }
    }
  }, [])

  const login = async (email, password, userType) => {
    setIsLoading(true)
    
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Check demo accounts
        const demoAccount = Object.values(DEMO_ACCOUNTS).find(
          account => account.email === email && 
                    account.password === password && 
                    account.userType === userType
        )

        if (demoAccount) {
          let userData
          
          if (userType === 'teacher') {
            userData = {
              ...TEACHER_DATA.profile,
              userType: 'teacher',
              isDemo: true
            }
          } else if (userType === 'admin') {
            userData = {
              ...ADMIN_DATA.profile,
              userType: 'admin',
              isDemo: true
            }
          }

          setUser(userData)
          setIsAuthenticated(true)
          localStorage.setItem('gurutrack-user', JSON.stringify(userData))
          setIsLoading(false)
          resolve(userData)
        } else {
          setIsLoading(false)
          reject(new Error('Invalid credentials'))
        }
      }, 1500) // Simulate API delay
    })
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('gurutrack-user')
  }

  const value = {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}