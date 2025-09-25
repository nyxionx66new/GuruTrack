import { initializeApp } from 'firebase/app'
import { getAuth, connectAuthEmulator } from 'firebase/auth'
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore'

// Firebase configuration - Replace with your actual config
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "demo-key",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "gurutrack-demo.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "gurutrack-demo",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "gurutrack-demo.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789:web:abcdef123456"
}

// Log Firebase configuration status (without exposing sensitive data)
console.log('Firebase Configuration Status:', {
  hasApiKey: !!firebaseConfig.apiKey && firebaseConfig.apiKey !== "demo-key",
  hasAuthDomain: !!firebaseConfig.authDomain && firebaseConfig.authDomain !== "gurutrack-demo.firebaseapp.com",
  hasProjectId: !!firebaseConfig.projectId && firebaseConfig.projectId !== "gurutrack-demo",
  projectId: firebaseConfig.projectId, // Safe to show project ID
  environment: import.meta.env.MODE
})

// Initialize Firebase
let app
try {
  app = initializeApp(firebaseConfig)
  console.log('Firebase app initialized successfully')
} catch (error) {
  console.error('Failed to initialize Firebase:', error)
  throw error
}

// Initialize Firebase Authentication and get a reference to the service
export let auth
try {
  auth = getAuth(app)
  console.log('Firebase Auth initialized successfully')
} catch (error) {
  console.error('Failed to initialize Firebase Auth:', error)
  throw error
}

// Initialize Cloud Firestore and get a reference to the service
export let db
try {
  db = getFirestore(app)
  console.log('Firestore initialized successfully')
} catch (error) {
  console.error('Failed to initialize Firestore:', error)
  throw error
}

// Connect to emulators in development (optional)
if (import.meta.env.DEV && import.meta.env.VITE_USE_FIREBASE_EMULATORS === 'true') {
  try {
    connectAuthEmulator(auth, 'http://localhost:9099')
    connectFirestoreEmulator(db, 'localhost', 8080)
    console.log('Connected to Firebase emulators')
  } catch (error) {
    console.warn('Emulator connection error:', error)
  }
}

export default app