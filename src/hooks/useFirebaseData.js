import { useState, useEffect, useCallback } from 'react'
import { 
  classService, 
  studentService, 
  lessonPlanService, 
  messageService, 
  feedbackService, 
  performanceService,
  createRealtimeListener,
  COLLECTIONS 
} from '../services/firebaseService'
import { useAuth } from '../context/AuthContext'
import { where, orderBy } from 'firebase/firestore'

// Custom hook for managing Firebase data operations
export const useFirebaseData = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Generic data fetcher with error handling
  const fetchData = useCallback(async (fetchFunction, ...args) => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchFunction(...args)
      return result
    } catch (err) {
      setError(err.message)
      console.error('Firebase data fetch error:', err)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  return { fetchData, loading, error, setError }
}

// Hook for teacher dashboard data
export const useTeacherData = () => {
  const { user } = useAuth()
  const { fetchData, loading, error } = useFirebaseData()
  const [classes, setClasses] = useState([])
  const [students, setStudents] = useState([])
  const [lessonPlans, setLessonPlans] = useState([])
  const [messages, setMessages] = useState([])
  const [feedback, setFeedback] = useState([])
  const [performance, setPerformance] = useState(null)

  // Load all teacher data
  const loadTeacherData = useCallback(async () => {
    if (!user?.id) return

    const [
      classesData,
      studentsData,
      lessonPlansData,
      messagesData,
      feedbackData,
      performanceData
    ] = await Promise.all([
      fetchData(classService.getClassesByTeacher, user.id),
      fetchData(studentService.getStudentsByTeacher, user.id),
      fetchData(lessonPlanService.getLessonPlansByTeacher, user.id),
      fetchData(messageService.getMessagesForUser, user.id),
      fetchData(feedbackService.getFeedbackForTeacher, user.id),
      fetchData(performanceService.getPerformanceData, user.id)
    ])

    if (classesData) setClasses(classesData)
    if (studentsData) setStudents(studentsData)
    if (lessonPlansData) setLessonPlans(lessonPlansData)
    if (messagesData) setMessages(messagesData)
    if (feedbackData) setFeedback(feedbackData)
    if (performanceData && performanceData.length > 0) {
      setPerformance(performanceData[0])
    }
  }, [user?.id, fetchData])

  // Setup real-time listeners
  useEffect(() => {
    if (!user?.id) return

    const unsubscribers = []

    // Listen to classes changes
    const classesUnsubscribe = createRealtimeListener(
      COLLECTIONS.CLASSES,
      setClasses,
      [where('teacherId', '==', user.id)]
    )
    unsubscribers.push(classesUnsubscribe)

    // Listen to students changes
    const studentsUnsubscribe = createRealtimeListener(
      COLLECTIONS.STUDENTS,
      setStudents,
      [where('teacherId', '==', user.id)]
    )
    unsubscribers.push(studentsUnsubscribe)

    // Listen to lesson plans changes
    const lessonPlansUnsubscribe = createRealtimeListener(
      COLLECTIONS.LESSON_PLANS,
      setLessonPlans,
      [where('teacherId', '==', user.id), orderBy('date', 'desc')]
    )
    unsubscribers.push(lessonPlansUnsubscribe)

    // Listen to messages changes
    const messagesUnsubscribe = createRealtimeListener(
      COLLECTIONS.MESSAGES,
      setMessages,
      [where('recipientId', '==', user.id), orderBy('date', 'desc')]
    )
    unsubscribers.push(messagesUnsubscribe)

    // Listen to feedback changes
    const feedbackUnsubscribe = createRealtimeListener(
      COLLECTIONS.FEEDBACK,
      setFeedback,
      [where('teacherId', '==', user.id), orderBy('date', 'desc')]
    )
    unsubscribers.push(feedbackUnsubscribe)

    // Listen to performance changes
    const performanceUnsubscribe = createRealtimeListener(
      COLLECTIONS.PERFORMANCE,
      (data) => {
        const userPerformance = data.find(p => p.teacherId === user.id)
        setPerformance(userPerformance || null)
      },
      [where('teacherId', '==', user.id)]
    )
    unsubscribers.push(performanceUnsubscribe)

    // Cleanup listeners
    return () => {
      unsubscribers.forEach(unsubscribe => unsubscribe())
    }
  }, [user?.id])

  // Initial data load
  useEffect(() => {
    loadTeacherData()
  }, [loadTeacherData])

  // Create new class
  const createClass = useCallback(async (classData) => {
    return await fetchData(classService.createClass, {
      ...classData,
      teacherId: user.id
    })
  }, [user?.id, fetchData])

  // Create new lesson plan
  const createLessonPlan = useCallback(async (lessonPlanData) => {
    return await fetchData(lessonPlanService.createLessonPlan, {
      ...lessonPlanData,
      teacherId: user.id
    })
  }, [user?.id, fetchData])

  // Create new student
  const createStudent = useCallback(async (studentData) => {
    return await fetchData(studentService.createStudent, {
      ...studentData,
      teacherId: user.id
    })
  }, [user?.id, fetchData])

  // Send message
  const sendMessage = useCallback(async (messageData) => {
    return await fetchData(messageService.sendMessage, {
      ...messageData,
      senderId: user.id
    })
  }, [user?.id, fetchData])

  // Mark message as read
  const markMessageAsRead = useCallback(async (messageId) => {
    return await fetchData(messageService.markMessageAsRead, messageId)
  }, [fetchData])

  // Submit feedback
  const submitFeedback = useCallback(async (feedbackData) => {
    return await fetchData(feedbackService.submitFeedback, {
      ...feedbackData,
      teacherId: user.id
    })
  }, [user?.id, fetchData])

  // Update performance
  const updatePerformance = useCallback(async (performanceData) => {
    return await fetchData(performanceService.updatePerformanceData, user.id, performanceData)
  }, [user?.id, fetchData])

  return {
    // Data
    classes,
    students,
    lessonPlans,
    messages,
    feedback,
    performance,
    
    // State
    loading,
    error,
    
    // Actions
    loadTeacherData,
    createClass,
    createLessonPlan,
    createStudent,
    sendMessage,
    markMessageAsRead,
    submitFeedback,
    updatePerformance
  }
}

// Hook for admin dashboard data
export const useAdminData = () => {
  const { fetchData, loading, error } = useFirebaseData()
  const [users, setUsers] = useState([])
  const [schoolStats, setSchoolStats] = useState({
    totalTeachers: 0,
    totalStudents: 0,
    totalClasses: 0,
    averagePerformance: 0
  })

  // Load admin data
  const loadAdminData = useCallback(async () => {
    // This would be implemented based on specific admin needs
    // For now, we'll use the UserManagement component directly
  }, [fetchData])

  useEffect(() => {
    loadAdminData()
  }, [loadAdminData])

  return {
    users,
    schoolStats,
    loading,
    error,
    loadAdminData
  }
}

// Hook for real-time notifications
export const useNotifications = () => {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    if (!user?.id) return

    // Setup real-time listener for notifications
    const unsubscribe = createRealtimeListener(
      COLLECTIONS.NOTIFICATIONS,
      setNotifications,
      [where('recipientId', '==', user.id), orderBy('createdAt', 'desc')]
    )

    return unsubscribe
  }, [user?.id])

  return notifications
}

export default useFirebaseData