# GuruTrack - Teacher Performance Management System

[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

A comprehensive, production-ready teacher performance management system built with React and Firebase. GuruTrack helps educational institutions track teacher performance, manage student data, and facilitate communication between educators and administrators.

## 🚀 Features

### For Teachers
- **Performance Dashboard** - Real-time performance metrics and analytics
- **Student Management** - Track student progress and attendance
- **Lesson Planning** - Create, organize, and manage lesson plans
- **Communication** - Messaging system with students and administrators
- **Progress Tracking** - Monitor personal and student goals

### For Administrators
- **User Management** - Create and manage teacher accounts
- **School Analytics** - Comprehensive performance insights
- **System Configuration** - Customize application settings
- **Database Management** - Initialize and manage data
- **Reporting** - Generate detailed performance reports

### System Features
- **Real-time Updates** - Live data synchronization across all users
- **Role-based Access** - Secure permissions for different user types
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Dark/Light Theme** - Customizable user interface
- **Production Ready** - Scalable architecture with Firebase backend

## 🛠️ Technology Stack

- **Frontend**: React 19, Vite, React Router
- **Backend**: Firebase (Authentication, Firestore, Functions)
- **UI Components**: Lucide React, Chart.js, Custom CSS
- **State Management**: React Context API
- **Build Tool**: Vite
- **Hosting**: Firebase Hosting (recommended)

## 📋 Prerequisites

- Node.js 16+ and npm/yarn
- Firebase account and project
- Git (for version control)

## 🚀 Quick Start

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd gurutrack
npm install
```

### 2. Firebase Setup
1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Authentication (Email/Password)
3. Create a Firestore database
4. Get your Firebase configuration

### 3. Configure Environment
```bash
# Copy the template and add your Firebase config
cp .env.template .env

# Edit .env with your Firebase configuration
REACT_APP_FIREBASE_API_KEY=your-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
# ... other Firebase config values
```

### 4. Start Development Server
```bash
npm run dev
```

### 5. Initialize Database (First Time Only)
1. Open the application in your browser
2. Login as admin or go to Admin Dashboard > Settings > Database
3. Click "Seed Database" to create sample data
4. Use the generated admin credentials to login

## 🔧 Configuration

### Firebase Security Rules
Update your Firestore security rules (see `FIREBASE_SETUP.md` for complete rules):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      // Admins can manage all users
      allow read, write: if request.auth != null && 
                            exists(/databases/$(database)/documents/users/$(request.auth.uid)) &&
                            get(/databases/$(database)/documents/users/$(request.auth.uid)).data.userType == 'admin';
    }
    // Add more rules for other collections...
  }
}
```

### Default Accounts (After Seeding)
- **Admin**: admin@gurutrack.com / Admin@123
- **Teacher 1**: sarah.johnson@gurutrack.com / Teacher@123
- **Teacher 2**: mike.chen@gurutrack.com / Teacher@123

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AdminUserManagement/
│   ├── AdminSettings/
│   ├── DatabaseSeeder/
│   ├── Navbar/
│   └── Footer/
├── context/            # React context providers
│   ├── AuthContext.jsx
│   └── ThemeContext.jsx
├── pages/              # Main application pages
│   ├── LandingPage/
│   ├── LoginPage/
│   ├── TeacherDashboard/
│   └── AdminDashboard/
├── services/           # Firebase and API services
│   ├── firebase.js
│   ├── firebaseService.js
│   ├── seedService.js
│   └── initializeApp.js
├── hooks/              # Custom React hooks
│   └── useFirebaseData.js
└── config/             # Configuration files
    └── mockData.js
```

## 🔑 Key Components

### Authentication System
- Firebase Authentication with email/password
- Role-based access control (Teacher/Admin)
- Protected routes and user session management
- Automatic logout and session timeout

### Data Management
- Real-time Firestore database
- Automated data synchronization
- Comprehensive CRUD operations
- Data validation and error handling

### User Interface
- Responsive design for all screen sizes
- Dark/Light theme support
- Interactive dashboards and charts
- Modern, professional styling

## 📱 Usage

### For Administrators
1. **Login** with admin credentials
2. **Create Users** via User Management section
3. **Configure Settings** in System Settings
4. **Monitor Performance** through analytics dashboard
5. **Generate Reports** for institutional insights

### For Teachers
1. **Login** with teacher credentials
2. **View Dashboard** for performance overview
3. **Manage Classes** and student data
4. **Create Lesson Plans** and track progress
5. **Communicate** with students and administration

## 🚀 Deployment

### Firebase Hosting (Recommended)
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in project
firebase init hosting

# Build and deploy
npm run build
firebase deploy
```

### Other Hosting Platforms
```bash
# Build for production
npm run build

# Upload the 'dist' folder to your hosting provider
```

## 🔒 Security Features

- **Authentication**: Secure Firebase authentication
- **Authorization**: Role-based access control
- **Data Protection**: Firestore security rules
- **Input Validation**: Client and server-side validation
- **Session Management**: Automatic timeout and logout
- **HTTPS**: Enforced secure connections

## 📊 Performance & Scalability

- **Real-time Updates**: Efficient Firestore listeners
- **Optimized Queries**: Indexed database operations
- **Code Splitting**: Lazy loading for better performance
- **Caching**: Service worker for offline functionality
- **CDN**: Firebase hosting with global CDN

## 🧪 Testing

```bash
# Run development server
npm run dev

# Build for production (test build)
npm run build

# Preview production build
npm run preview
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

- **Documentation**: See `FIREBASE_SETUP.md` for detailed setup instructions
- **Issues**: Create an issue for bugs or feature requests
- **Email**: Contact your development team for support

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎉 Acknowledgments

- Built with Firebase for reliable backend services
- UI icons provided by Lucide React
- Charts powered by Chart.js
- Inspired by modern educational technology needs

---

**Ready to transform your educational institution's teacher management? Get started with GuruTrack today!** 🚀