import { collection, doc, writeBatch, serverTimestamp, getDocs } from 'firebase/firestore'
import { createUserWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth, db } from '../config/firebase'
import { COLLECTIONS } from './firebaseService'

// Production-ready seed data structure
const SEED_DATA = {
  // Default admin account
  defaultAdmin: {
    email: 'admin@gurutrack.com',
    password: 'Admin@123',
    userData: {
      name: 'System Administrator',
      userType: 'admin',
      role: 'System Administrator',
      department: 'Administration',
      avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150',
      isActive: true,
      permissions: ['create_users', 'manage_system', 'view_reports', 'manage_schools']
    }
  },

  // Sample teacher accounts
  teachers: [
    {
      email: 'sarah.johnson@gurutrack.com',
      password: 'Teacher@123',
      userData: {
        name: 'Sarah Johnson',
        userType: 'teacher',
        role: 'Mathematics Teacher',
        department: 'Mathematics',
        avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
        subjects: ['Algebra', 'Geometry', 'Calculus'],
        grades: ['9th Grade', '10th Grade', '11th Grade'],
        experience: '8 years',
        isActive: true,
        schoolId: 'school_001',
        employeeId: 'EMP001'
      }
    },
    {
      email: 'mike.chen@gurutrack.com', 
      password: 'Teacher@123',
      userData: {
        name: 'Michael Chen',
        userType: 'teacher',
        role: 'Science Teacher',
        department: 'Science',
        avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150',
        subjects: ['Physics', 'Chemistry', 'Biology'],
        grades: ['10th Grade', '11th Grade', '12th Grade'],
        experience: '5 years',
        isActive: true,
        schoolId: 'school_001',
        employeeId: 'EMP002'
      }
    }
  ],

  // Sample classes
  classes: [
    {
      name: 'Algebra II - Period 1',
      subject: 'Mathematics',
      grade: '10th Grade',
      room: 'Room 204',
      schedule: 'Mon, Wed, Fri',
      time: '8:00 AM - 9:00 AM',
      schoolYear: '2024-2025',
      semester: 'Fall',
      isActive: true,
      maxStudents: 30,
      description: 'Advanced algebra concepts including quadratic equations, polynomials, and functions'
    },
    {
      name: 'Geometry - Period 3',
      subject: 'Mathematics', 
      grade: '9th Grade',
      room: 'Room 204',
      schedule: 'Mon, Wed, Fri',
      time: '10:30 AM - 11:30 AM',
      schoolYear: '2024-2025',
      semester: 'Fall',
      isActive: true,
      maxStudents: 32,
      description: 'Fundamental geometry concepts including shapes, angles, and proofs'
    },
    {
      name: 'Physics - Period 2',
      subject: 'Science',
      grade: '11th Grade', 
      room: 'Room 301',
      schedule: 'Tue, Thu',
      time: '9:15 AM - 10:45 AM',
      schoolYear: '2024-2025',
      semester: 'Fall',
      isActive: true,
      maxStudents: 25,
      description: 'Introduction to physics principles including mechanics, energy, and motion'
    }
  ],

  // Sample students
  students: [
    {
      name: 'Emma Johnson',
      email: 'emma.johnson@student.school.edu',
      grade: '10th Grade',
      studentId: 'STU001',
      avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
      dateOfBirth: '2008-03-15',
      parentEmail: 'parent.emma@email.com',
      parentPhone: '+1-555-0101',
      address: '123 Maple Street, City, State 12345',
      isActive: true,
      enrollmentDate: '2024-08-15'
    },
    {
      name: 'Michael Rodriguez',
      email: 'michael.rodriguez@student.school.edu',
      grade: '10th Grade',
      studentId: 'STU002',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
      dateOfBirth: '2008-07-22',
      parentEmail: 'parent.michael@email.com',
      parentPhone: '+1-555-0102',
      address: '456 Oak Avenue, City, State 12345',
      isActive: true,
      enrollmentDate: '2024-08-15'
    },
    {
      name: 'Sarah Williams',
      email: 'sarah.williams@student.school.edu',
      grade: '11th Grade',
      studentId: 'STU003',
      avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150',
      dateOfBirth: '2007-11-08',
      parentEmail: 'parent.sarah@email.com', 
      parentPhone: '+1-555-0103',
      address: '789 Pine Road, City, State 12345',
      isActive: true,
      enrollmentDate: '2023-08-15'
    }
  ],

  // Sample lesson plans
  lessonPlans: [
    {
      title: 'Introduction to Quadratic Equations',
      subject: 'Algebra II',
      grade: '10th Grade',
      duration: '50 minutes',
      status: 'published',
      objectives: [
        'Understand the standard form of quadratic equations',
        'Identify coefficients a, b, and c',
        'Solve simple quadratic equations using factoring'
      ],
      materials: ['Whiteboard', 'Graphing Calculator', 'Practice Worksheets', 'Graph Paper'],
      activities: [
        { time: '10 min', activity: 'Warm-up review of linear equations' },
        { time: '15 min', activity: 'Introduction to quadratic form ax² + bx + c = 0' },
        { time: '20 min', activity: 'Guided practice with simple factoring' },
        { time: '5 min', activity: 'Wrap-up and assignment preview' }
      ],
      assessments: ['Exit ticket', 'Homework assignment'],
      homework: 'Practice problems 1-20 on page 145',
      notes: 'Focus on visual representations using graphs'
    }
  ],

  // Sample performance data template
  performanceTemplate: {
    overall: { score: 85, change: 0, trend: 'neutral', label: 'Overall Performance' },
    students: { count: 0, change: 0, trend: 'neutral', label: 'Students Taught' },
    lessonPlans: { count: 0, change: 0, trend: 'neutral', label: 'Lesson Plans' },
    attendance: { score: 95, change: 0, trend: 'neutral', label: 'Attendance Rate' },
    monthlyScores: [85, 85, 85, 85, 85],
    studentSatisfaction: [85, 85, 85, 85, 85],
    classAverages: {},
    goals: []
  }
}

// Seed service functions
export const seedService = {
  async seedDatabase() {
    try {
      console.log('Starting database seeding...')
      
      // Check if Firebase is properly configured
      if (!auth || !db) {
        throw new Error('Firebase is not properly configured. Please check your Firebase configuration.')
      }

      // Check if we can connect to Firestore
      try {
        const testRef = collection(db, 'test')
        console.log('Firebase connection test passed')
      } catch (error) {
        throw new Error('Cannot connect to Firestore. Please check your Firebase configuration and internet connection.')
      }
      
      // Create batch for Firestore operations
      const batch = writeBatch(db)
      const createdUsers = []
      
      // Store current user to restore later
      const currentUser = auth.currentUser
      
      // 1. Create admin account
      console.log('Creating admin account...')
      try {
        const adminCreds = await createUserWithEmailAndPassword(
          auth, 
          SEED_DATA.defaultAdmin.email, 
          SEED_DATA.defaultAdmin.password
        )
        
        const adminRef = doc(db, COLLECTIONS.USERS, adminCreds.user.uid)
        batch.set(adminRef, {
          ...SEED_DATA.defaultAdmin.userData,
          uid: adminCreds.user.uid,
          email: adminCreds.user.email,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        })
        createdUsers.push({ uid: adminCreds.user.uid, userType: 'admin', email: adminCreds.user.email })
        
        // Sign out the admin user immediately
        await signOut(auth)
        
      } catch (error) {
        if (error.code === 'auth/email-already-in-use') {
          console.log('Admin account already exists, skipping...')
        } else {
          throw new Error(`Failed to create admin account: ${error.message}`)
        }
      }
      
      // 2. Create teacher accounts
      console.log('Creating teacher accounts...')
      for (const teacher of SEED_DATA.teachers) {
        try {
          const teacherCreds = await createUserWithEmailAndPassword(
            auth,
            teacher.email,
            teacher.password
          )
          
          const teacherRef = doc(db, COLLECTIONS.USERS, teacherCreds.user.uid)
          batch.set(teacherRef, {
            ...teacher.userData,
            uid: teacherCreds.user.uid,
            email: teacherCreds.user.email,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          })
          createdUsers.push({ uid: teacherCreds.user.uid, userType: 'teacher', email: teacherCreds.user.email })
          
          // Sign out each teacher account immediately
          await signOut(auth)
          
        } catch (error) {
          if (error.code === 'auth/email-already-in-use') {
            console.log(`Teacher account ${teacher.email} already exists, skipping...`)
          } else {
            console.error(`Failed to create teacher account ${teacher.email}:`, error.message)
          }
        }
      }
      
      // 3. Create classes and link to teachers
      console.log('Creating classes...')
      const teacherIds = createdUsers.filter(u => u.userType === 'teacher').map(u => u.uid)
      
      SEED_DATA.classes.forEach((classData, index) => {
        const classRef = doc(collection(db, COLLECTIONS.CLASSES))
        batch.set(classRef, {
          ...classData,
          teacherId: teacherIds[index % teacherIds.length] || teacherIds[0], // Distribute classes among teachers
          studentCount: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        })
      })
      
      // 4. Create students
      console.log('Creating students...')
      SEED_DATA.students.forEach((studentData) => {
        const studentRef = doc(collection(db, COLLECTIONS.STUDENTS))
        batch.set(studentRef, {
          ...studentData,
          teacherId: teacherIds[0] || null, // Assign to first teacher
          classIds: [], // Will be assigned later
          currentGrade: 85,
          attendance: 95,
          assignments: { completed: 0, total: 0 },
          performance: 'good',
          lastActivity: new Date().toISOString().split('T')[0],
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        })
      })
      
      // 5. Create lesson plans for teachers
      console.log('Creating lesson plans...')
      teacherIds.forEach((teacherId) => {
        SEED_DATA.lessonPlans.forEach((lessonData) => {
          const lessonRef = doc(collection(db, COLLECTIONS.LESSON_PLANS))
          batch.set(lessonRef, {
            ...lessonData,
            teacherId,
            date: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Random date within 30 days
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          })
        })
      })
      
      // 6. Create performance data for teachers
      console.log('Creating performance data...')
      teacherIds.forEach((teacherId) => {
        const performanceRef = doc(collection(db, COLLECTIONS.PERFORMANCE))
        batch.set(performanceRef, {
          ...SEED_DATA.performanceTemplate,
          teacherId,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        })
      })
      
      // Commit all batch operations
      console.log('Committing batch operations...')
      await batch.commit()
      
      console.log('Database seeding completed successfully!')
      return {
        success: true,
        message: 'Database seeded with sample data',
        createdUsers: createdUsers.length,
        adminEmail: SEED_DATA.defaultAdmin.email,
        adminPassword: SEED_DATA.defaultAdmin.password,
        teacherCredentials: SEED_DATA.teachers.map(t => ({ email: t.email, password: t.password })),
        accounts: createdUsers
      }
      
    } catch (error) {
      console.error('Error seeding database:', error)
      throw new Error(`Database seeding failed: ${error.message}`)
    }
  },

  // Helper function to check if database is already seeded
  async isDatabaseSeeded() {
    try {
      if (!db) {
        console.error('Firestore database not initialized')
        return false
      }
      
      const usersRef = collection(db, COLLECTIONS.USERS)
      const snapshot = await getDocs(usersRef)
      return !snapshot.empty
    } catch (error) {
      console.error('Error checking database state:', error)
      return false
    }
  },

  // Check Firebase connection
  async checkFirebaseConnection() {
    try {
      if (!auth || !db) {
        return { connected: false, error: 'Firebase not initialized' }
      }
      
      // Test Firestore connection
      const testRef = collection(db, 'test')
      await getDocs(testRef)
      
      return { connected: true, error: null }
    } catch (error) {
      return { connected: false, error: error.message }
    }
  }
}

export default seedService