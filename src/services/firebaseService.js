import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  writeBatch,
  serverTimestamp 
} from 'firebase/firestore'
import { db } from '../config/firebase'

// Collection names
export const COLLECTIONS = {
  USERS: 'users',
  CLASSES: 'classes',
  STUDENTS: 'students',
  LESSON_PLANS: 'lessonPlans',
  MESSAGES: 'messages',
  FEEDBACK: 'feedback',
  REPORTS: 'reports',
  NOTIFICATIONS: 'notifications',
  PERFORMANCE: 'performance'
}

// User service
export const userService = {
  // Create user profile
  async createUserProfile(uid, userData) {
    const userRef = doc(db, COLLECTIONS.USERS, uid)
    return await updateDoc(userRef, {
      ...userData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
  },

  // Get user profile
  async getUserProfile(uid) {
    const userRef = doc(db, COLLECTIONS.USERS, uid)
    const userSnap = await getDoc(userRef)
    return userSnap.exists() ? { id: userSnap.id, ...userSnap.data() } : null
  },

  // Update user profile
  async updateUserProfile(uid, userData) {
    const userRef = doc(db, COLLECTIONS.USERS, uid)
    return await updateDoc(userRef, {
      ...userData,
      updatedAt: serverTimestamp()
    })
  },

  // Get all users (admin only)
  async getAllUsers() {
    const usersRef = collection(db, COLLECTIONS.USERS)
    const snapshot = await getDocs(usersRef)
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  },

  // Get users by role
  async getUsersByRole(userType) {
    const usersRef = collection(db, COLLECTIONS.USERS)
    const q = query(usersRef, where('userType', '==', userType))
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  }
}

// Classes service
export const classService = {
  // Get classes for teacher
  async getClassesByTeacher(teacherId) {
    const classesRef = collection(db, COLLECTIONS.CLASSES)
    const q = query(classesRef, where('teacherId', '==', teacherId))
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  },

  // Create new class
  async createClass(classData) {
    const classesRef = collection(db, COLLECTIONS.CLASSES)
    return await addDoc(classesRef, {
      ...classData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
  },

  // Update class
  async updateClass(classId, classData) {
    const classRef = doc(db, COLLECTIONS.CLASSES, classId)
    return await updateDoc(classRef, {
      ...classData,
      updatedAt: serverTimestamp()
    })
  },

  // Delete class
  async deleteClass(classId) {
    const classRef = doc(db, COLLECTIONS.CLASSES, classId)
    return await deleteDoc(classRef)
  }
}

// Students service
export const studentService = {
  // Get students by class
  async getStudentsByClass(classId) {
    const studentsRef = collection(db, COLLECTIONS.STUDENTS)
    const q = query(studentsRef, where('classIds', 'array-contains', classId))
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  },

  // Get students by teacher
  async getStudentsByTeacher(teacherId) {
    const studentsRef = collection(db, COLLECTIONS.STUDENTS)
    const q = query(studentsRef, where('teacherId', '==', teacherId))
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  },

  // Create student
  async createStudent(studentData) {
    const studentsRef = collection(db, COLLECTIONS.STUDENTS)
    return await addDoc(studentsRef, {
      ...studentData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
  },

  // Update student
  async updateStudent(studentId, studentData) {
    const studentRef = doc(db, COLLECTIONS.STUDENTS, studentId)
    return await updateDoc(studentRef, {
      ...studentData,
      updatedAt: serverTimestamp()
    })
  }
}

// Lesson Plans service
export const lessonPlanService = {
  // Get lesson plans by teacher
  async getLessonPlansByTeacher(teacherId) {
    const lessonPlansRef = collection(db, COLLECTIONS.LESSON_PLANS)
    const q = query(
      lessonPlansRef, 
      where('teacherId', '==', teacherId),
      orderBy('date', 'desc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  },

  // Create lesson plan
  async createLessonPlan(lessonPlanData) {
    const lessonPlansRef = collection(db, COLLECTIONS.LESSON_PLANS)
    return await addDoc(lessonPlansRef, {
      ...lessonPlanData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
  },

  // Update lesson plan
  async updateLessonPlan(lessonPlanId, lessonPlanData) {
    const lessonPlanRef = doc(db, COLLECTIONS.LESSON_PLANS, lessonPlanId)
    return await updateDoc(lessonPlanRef, {
      ...lessonPlanData,
      updatedAt: serverTimestamp()
    })
  },

  // Delete lesson plan
  async deleteLessonPlan(lessonPlanId) {
    const lessonPlanRef = doc(db, COLLECTIONS.LESSON_PLANS, lessonPlanId)
    return await deleteDoc(lessonPlanRef)
  }
}

// Messages service
export const messageService = {
  // Get messages for user
  async getMessagesForUser(userId) {
    const messagesRef = collection(db, COLLECTIONS.MESSAGES)
    const q = query(
      messagesRef, 
      where('recipientId', '==', userId),
      orderBy('date', 'desc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  },

  // Send message
  async sendMessage(messageData) {
    const messagesRef = collection(db, COLLECTIONS.MESSAGES)
    return await addDoc(messagesRef, {
      ...messageData,
      createdAt: serverTimestamp(),
      date: new Date().toISOString().split('T')[0]
    })
  },

  // Mark message as read
  async markMessageAsRead(messageId) {
    const messageRef = doc(db, COLLECTIONS.MESSAGES, messageId)
    return await updateDoc(messageRef, {
      read: true,
      readAt: serverTimestamp()
    })
  }
}

// Feedback service
export const feedbackService = {
  // Get feedback for teacher
  async getFeedbackForTeacher(teacherId) {
    const feedbackRef = collection(db, COLLECTIONS.FEEDBACK)
    const q = query(
      feedbackRef, 
      where('teacherId', '==', teacherId),
      orderBy('date', 'desc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  },

  // Submit feedback
  async submitFeedback(feedbackData) {
    const feedbackRef = collection(db, COLLECTIONS.FEEDBACK)
    return await addDoc(feedbackRef, {
      ...feedbackData,
      createdAt: serverTimestamp(),
      date: new Date().toISOString().split('T')[0]
    })
  }
}

// Performance service
export const performanceService = {
  // Get performance data for teacher
  async getPerformanceData(teacherId) {
    const performanceRef = collection(db, COLLECTIONS.PERFORMANCE)
    const q = query(performanceRef, where('teacherId', '==', teacherId))
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  },

  // Update performance data
  async updatePerformanceData(teacherId, performanceData) {
    const performanceRef = collection(db, COLLECTIONS.PERFORMANCE)
    const q = query(performanceRef, where('teacherId', '==', teacherId))
    const snapshot = await getDocs(q)
    
    if (snapshot.empty) {
      // Create new performance record
      return await addDoc(performanceRef, {
        teacherId,
        ...performanceData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      })
    } else {
      // Update existing performance record
      const performanceDoc = snapshot.docs[0]
      const performanceDocRef = doc(db, COLLECTIONS.PERFORMANCE, performanceDoc.id)
      return await updateDoc(performanceDocRef, {
        ...performanceData,
        updatedAt: serverTimestamp()
      })
    }
  }
}

// Real-time listeners
export const createRealtimeListener = (collectionName, callback, constraints = []) => {
  let q = collection(db, collectionName)
  
  if (constraints.length > 0) {
    q = query(q, ...constraints)
  }
  
  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    callback(data)
  })
}

// Batch operations
export const batchService = {
  async batchWrite(operations) {
    const batch = writeBatch(db)
    
    operations.forEach(({ type, ref, data }) => {
      switch (type) {
        case 'set':
          batch.set(ref, data)
          break
        case 'update':
          batch.update(ref, data)
          break
        case 'delete':
          batch.delete(ref)
          break
      }
    })
    
    return await batch.commit()
  }
}