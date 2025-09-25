import React, { createContext, useContext, useState, useEffect } from 'react'
import { 
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword
} from 'firebase/auth'
import { auth } from '../config/firebase'
import { userService } from '../services/firebaseService'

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
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Listen to authentication state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setIsLoading(true)
      
      if (firebaseUser) {
        try {
          // Get user profile from Firestore
          const userProfile = await userService.getUserProfile(firebaseUser.uid)
          
          if (userProfile) {
            const userData = {
              ...userProfile,
              id: firebaseUser.uid,
              email: firebaseUser.email
            }
            setUser(userData)
            setIsAuthenticated(true)
          } else {
            // User exists in Auth but no profile in Firestore
            console.error('User profile not found in Firestore')
            await signOut(auth)
            setUser(null)
            setIsAuthenticated(false)
          }
        } catch (error) {
          console.error('Error fetching user profile:', error)
          setUser(null)
          setIsAuthenticated(false)
        }
      } else {
        setUser(null)
        setIsAuthenticated(false)
      }
      
      setIsLoading(false)
    })

    return unsubscribe
  }, [])

  const login = async (email, password, userType) => {
    setIsLoading(true)
    
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      const firebaseUser = userCredential.user
      
      // Get user profile to verify userType
      const userProfile = await userService.getUserProfile(firebaseUser.uid)
      
      if (!userProfile) {
        throw new Error('User profile not found')
      }
      
      // Verify user type matches
      if (userProfile.userType !== userType) {
        throw new Error(`Invalid user type. Expected ${userType}, got ${userProfile.userType}`)
      }
      
      const userData = {
        ...userProfile,
        id: firebaseUser.uid,
        email: firebaseUser.email
      }
      
      setUser(userData)
      setIsAuthenticated(true)
      setIsLoading(false)
      
      return userData
    } catch (error) {
      setIsLoading(false)
      
      // Handle Firebase Auth errors
      let errorMessage = 'Login failed'
      
      switch (error.code) {
        case 'auth/user-not-found':
          errorMessage = 'No account found with this email'
          break
        case 'auth/wrong-password':
          errorMessage = 'Incorrect password'
          break
        case 'auth/invalid-email':
          errorMessage = 'Invalid email address'
          break
        case 'auth/too-many-requests':
          errorMessage = 'Too many failed attempts. Please try again later'
          break
        case 'auth/network-request-failed':
          errorMessage = 'Network error. Please check your connection'
          break
        default:
          errorMessage = error.message
      }
      
      throw new Error(errorMessage)
    }
  }

  // Admin function to create user accounts
  const createUserAccount = async (email, password, userData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      const firebaseUser = userCredential.user
      
      // Create user profile in Firestore
      await userService.createUserProfile(firebaseUser.uid, {
        ...userData,
        email: firebaseUser.email,
        uid: firebaseUser.uid
      })
      
      return firebaseUser
    } catch (error) {
      let errorMessage = 'Account creation failed'
      
      switch (error.code) {
        case 'auth/email-already-in-use':
          errorMessage = 'An account with this email already exists'
          break
        case 'auth/weak-password':
          errorMessage = 'Password is too weak'
          break
        case 'auth/invalid-email':
          errorMessage = 'Invalid email address'
          break
        default:
          errorMessage = error.message
      }
      
      throw new Error(errorMessage)
    }
  }

  const logout = async () => {
    try {
      await signOut(auth)
      setUser(null)
      setIsAuthenticated(false)
    } catch (error) {
      console.error('Logout error:', error)
      throw new Error('Logout failed')
    }
  }

  const value = {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    createUserAccount
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}