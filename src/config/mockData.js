// Mock data configuration for GuruTrack
export const DEMO_ACCOUNTS = {
  teacher: {
    email: 'sarah.johnson@demo.com',
    password: 'demo123',
    userType: 'teacher'
  },
  admin: {
    email: 'admin@demo.com',
    password: 'admin123',
    userType: 'admin'
  }
}

export const TEACHER_DATA = {
  profile: {
    id: 'teacher_001',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@demo.com',
    role: 'Mathematics Teacher',
    department: 'Mathematics',
    avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
    joinDate: '2020-09-01',
    experience: '8 years',
    subjects: ['Algebra', 'Geometry', 'Calculus'],
    grades: ['9th Grade', '10th Grade', '11th Grade']
  },
  
  performance: {
    overall: {
      score: 94,
      change: 5,
      trend: 'up',
      label: 'Overall Performance'
    },
    students: {
      count: 156,
      change: 12,
      trend: 'up',
      label: 'Students Taught'
    },
    lessonPlans: {
      count: 24,
      change: 3,
      trend: 'up',
      label: 'Lesson Plans'
    },
    attendance: {
      score: 98,
      change: 2,
      trend: 'up',
      label: 'Attendance Rate'
    }
  },

  recentActivities: [
    {
      id: 1,
      type: 'lesson',
      title: 'Created new lesson plan for Quadratic Equations',
      time: '2 hours ago',
      icon: 'BookOpen'
    },
    {
      id: 2,
      type: 'feedback',
      title: 'Received feedback from 15 students',
      time: '4 hours ago',
      icon: 'MessageSquare'
    },
    {
      id: 3,
      type: 'achievement',
      title: 'Achieved 95% student satisfaction rate',
      time: '1 day ago',
      icon: 'Award'
    },
    {
      id: 4,
      type: 'assignment',
      title: 'Graded 28 assignments for Algebra II',
      time: '2 days ago',
      icon: 'CheckCircle'
    }
  ],

  upcomingTasks: [
    {
      id: 1,
      title: 'Parent-Teacher Conference',
      dueDate: '2025-01-25',
      priority: 'high',
      type: 'meeting'
    },
    {
      id: 2,
      title: 'Submit Quarterly Report',
      dueDate: '2025-01-28',
      priority: 'medium',
      type: 'report'
    },
    {
      id: 3,
      title: 'Prepare Midterm Exam',
      dueDate: '2025-02-01',
      priority: 'high',
      type: 'exam'
    },
    {
      id: 4,
      title: 'Update Lesson Plans',
      dueDate: '2025-02-05',
      priority: 'low',
      type: 'planning'
    }
  ],

  classes: [
    {
      id: 1,
      name: 'Algebra II - Period 1',
      students: 28,
      time: '8:00 AM - 9:00 AM',
      room: 'Room 204',
      nextClass: '2025-01-24'
    },
    {
      id: 2,
      name: 'Geometry - Period 3',
      students: 32,
      time: '10:30 AM - 11:30 AM',
      room: 'Room 204',
      nextClass: '2025-01-24'
    },
    {
      id: 3,
      name: 'Calculus - Period 5',
      students: 24,
      time: '1:00 PM - 2:00 PM',
      room: 'Room 204',
      nextClass: '2025-01-24'
    }
  ],

  performanceChart: {
    labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan'],
    datasets: [
      {
        label: 'Performance Score',
        data: [85, 88, 91, 89, 94],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4
      },
      {
        label: 'Student Satisfaction',
        data: [82, 86, 89, 92, 95],
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4
      }
    ]
  },

  goals: [
    {
      id: 1,
      title: 'Improve Student Engagement',
      progress: 75,
      target: 'March 2025',
      status: 'on-track'
    },
    {
      id: 2,
      title: 'Complete Advanced Teaching Certification',
      progress: 45,
      target: 'June 2025',
      status: 'on-track'
    },
    {
      id: 3,
      title: 'Implement New Teaching Methods',
      progress: 90,
      target: 'February 2025',
      status: 'ahead'
    }
  ],

  notifications: [
    {
      id: 1,
      title: 'New feedback received',
      message: 'You have 3 new student feedback responses',
      time: '10 minutes ago',
      type: 'info',
      read: false
    },
    {
      id: 2,
      title: 'Meeting reminder',
      message: 'Department meeting tomorrow at 3:00 PM',
      time: '2 hours ago',
      type: 'warning',
      read: false
    },
    {
      id: 3,
      title: 'Achievement unlocked',
      message: 'Congratulations! You reached 95% satisfaction rate',
      time: '1 day ago',
      type: 'success',
      read: true
    }
  ]
}

// Additional mock data for all dashboard pages
export const CLASSES_DATA = [
  {
    id: 1,
    name: 'Algebra II - Period 1',
    subject: 'Mathematics',
    grade: '10th Grade',
    students: 28,
    time: '8:00 AM - 9:00 AM',
    room: 'Room 204',
    schedule: 'Mon, Wed, Fri',
    nextClass: '2025-01-24',
    averageGrade: 87,
    attendance: 95,
    assignments: 12,
    completedAssignments: 10
  },
  {
    id: 2,
    name: 'Geometry - Period 3',
    subject: 'Mathematics',
    grade: '9th Grade',
    students: 32,
    time: '10:30 AM - 11:30 AM',
    room: 'Room 204',
    schedule: 'Mon, Wed, Fri',
    nextClass: '2025-01-24',
    averageGrade: 91,
    attendance: 98,
    assignments: 15,
    completedAssignments: 14
  },
  {
    id: 3,
    name: 'Calculus - Period 5',
    subject: 'Mathematics',
    grade: '11th Grade',
    students: 24,
    time: '1:00 PM - 2:00 PM',
    room: 'Room 204',
    schedule: 'Tue, Thu',
    nextClass: '2025-01-24',
    averageGrade: 89,
    attendance: 92,
    assignments: 8,
    completedAssignments: 7
  }
]

export const LESSON_PLANS_DATA = [
  {
    id: 1,
    title: 'Quadratic Equations Introduction',
    subject: 'Algebra II',
    grade: '10th Grade',
    duration: '50 minutes',
    date: '2025-01-24',
    status: 'published',
    objectives: [
      'Understand the standard form of quadratic equations',
      'Identify coefficients a, b, and c',
      'Solve simple quadratic equations'
    ],
    materials: ['Whiteboard', 'Graphing Calculator', 'Worksheets'],
    activities: [
      'Warm-up review (10 min)',
      'Introduction to quadratics (15 min)',
      'Guided practice (20 min)',
      'Independent work (5 min)'
    ]
  },
  {
    id: 2,
    title: 'Properties of Triangles',
    subject: 'Geometry',
    grade: '9th Grade',
    duration: '50 minutes',
    date: '2025-01-25',
    status: 'draft',
    objectives: [
      'Identify different types of triangles',
      'Calculate triangle perimeter and area',
      'Apply triangle inequality theorem'
    ],
    materials: ['Ruler', 'Protractor', 'Triangle cutouts'],
    activities: [
      'Triangle sorting activity (15 min)',
      'Measurement practice (20 min)',
      'Problem solving (15 min)'
    ]
  },
  {
    id: 3,
    title: 'Derivatives and Limits',
    subject: 'Calculus',
    grade: '11th Grade',
    duration: '50 minutes',
    date: '2025-01-26',
    status: 'scheduled',
    objectives: [
      'Understand the concept of limits',
      'Calculate basic derivatives',
      'Apply derivative rules'
    ],
    materials: ['Graphing software', 'Calculator', 'Practice problems'],
    activities: [
      'Limit visualization (15 min)',
      'Derivative calculation (25 min)',
      'Real-world applications (10 min)'
    ]
  }
]

export const STUDENTS_DATA = [
  {
    id: 1,
    name: 'Emma Johnson',
    email: 'emma.johnson@school.edu',
    grade: '10th Grade',
    classes: ['Algebra II'],
    avatar: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150',
    currentGrade: 92,
    attendance: 98,
    assignments: { completed: 15, total: 16 },
    lastActivity: '2025-01-23',
    performance: 'excellent',
    notes: 'Consistently high performer, shows great understanding of concepts'
  },
  {
    id: 2,
    name: 'Michael Chen',
    email: 'michael.chen@school.edu',
    grade: '9th Grade',
    classes: ['Geometry'],
    avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150',
    currentGrade: 87,
    attendance: 95,
    assignments: { completed: 12, total: 14 },
    lastActivity: '2025-01-22',
    performance: 'good',
    notes: 'Good student, sometimes needs extra help with complex problems'
  },
  {
    id: 3,
    name: 'Sarah Williams',
    email: 'sarah.williams@school.edu',
    grade: '11th Grade',
    classes: ['Calculus'],
    avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150',
    currentGrade: 95,
    attendance: 100,
    assignments: { completed: 8, total: 8 },
    lastActivity: '2025-01-23',
    performance: 'excellent',
    notes: 'Outstanding student, helps peers and shows leadership'
  },
  {
    id: 4,
    name: 'David Rodriguez',
    email: 'david.rodriguez@school.edu',
    grade: '10th Grade',
    classes: ['Algebra II'],
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
    currentGrade: 78,
    attendance: 88,
    assignments: { completed: 11, total: 16 },
    lastActivity: '2025-01-20',
    performance: 'needs-improvement',
    notes: 'Struggling with attendance and assignment completion'
  }
]

export const PERFORMANCE_DATA = {
  monthlyScores: [85, 88, 91, 89, 94, 92],
  studentSatisfaction: [82, 86, 89, 92, 95, 93],
  classAverages: {
    'Algebra II': 87,
    'Geometry': 91,
    'Calculus': 89
  },
  improvementAreas: [
    { area: 'Student Engagement', score: 85, target: 90 },
    { area: 'Assignment Quality', score: 92, target: 95 },
    { area: 'Class Participation', score: 78, target: 85 }
  ]
}

export const REPORTS_DATA = [
  {
    id: 1,
    title: 'Monthly Performance Report',
    type: 'performance',
    date: '2025-01-01',
    status: 'completed',
    summary: 'Overall performance improved by 5% this month'
  },
  {
    id: 2,
    title: 'Student Progress Report',
    type: 'student-progress',
    date: '2025-01-15',
    status: 'pending',
    summary: 'Detailed analysis of individual student progress'
  },
  {
    id: 3,
    title: 'Class Attendance Report',
    type: 'attendance',
    date: '2025-01-20',
    status: 'completed',
    summary: 'Average attendance rate: 95%'
  }
]

export const MESSAGES_DATA = [
  {
    id: 1,
    from: 'Principal Johnson',
    subject: 'Faculty Meeting Tomorrow',
    preview: 'Please remember we have a faculty meeting tomorrow at 3:00 PM...',
    date: '2025-01-23',
    read: false,
    priority: 'high'
  },
  {
    id: 2,
    from: 'Parent - Emma Johnson',
    subject: 'Question about homework',
    preview: 'Hi Ms. Johnson, I wanted to ask about the homework assignment...',
    date: '2025-01-22',
    read: true,
    priority: 'medium'
  },
  {
    id: 3,
    from: 'IT Department',
    subject: 'System Maintenance',
    preview: 'The learning management system will be down for maintenance...',
    date: '2025-01-21',
    read: true,
    priority: 'low'
  }
]

export const FEEDBACK_DATA = [
  {
    id: 1,
    from: 'Emma Johnson',
    class: 'Algebra II',
    rating: 5,
    comment: 'Ms. Johnson explains concepts very clearly and is always helpful!',
    date: '2025-01-22',
    type: 'student'
  },
  {
    id: 2,
    from: 'Principal Smith',
    rating: 4,
    comment: 'Great classroom management and student engagement.',
    date: '2025-01-20',
    type: 'admin'
  },
  {
    id: 3,
    from: 'Michael Chen',
    class: 'Geometry',
    rating: 4,
    comment: 'The visual examples really help me understand the concepts.',
    date: '2025-01-19',
    type: 'student'
  }
]

export const ADMIN_DATA = {
  profile: {
    id: 'admin_001',
    name: 'Dr. Michael Chen',
    email: 'admin@demo.com',
    role: 'School Administrator',
    department: 'Administration',
    avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  
  schoolStats: {
    totalTeachers: 45,
    totalStudents: 1250,
    averagePerformance: 87,
    activeClasses: 156
  }
}