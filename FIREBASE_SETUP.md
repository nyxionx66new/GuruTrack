# Firebase Setup Guide for GuruTrack

## 🚀 Complete Setup Instructions

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter project name: `gurutrack-production` (or your preferred name)
4. Choose whether to enable Google Analytics (recommended)
5. Click "Create project"

### 2. Enable Authentication

1. In your Firebase project, go to **Authentication** > **Sign-in method**
2. Click on **Email/Password**
3. Enable **Email/Password** authentication
4. Save changes

### 3. Setup Firestore Database

1. Go to **Firestore Database** > **Create database**
2. Choose **Start in production mode** (we'll configure rules next)
3. Select your preferred location (choose closest to your users)
4. Click "Done"

### 4. Configure Firestore Security Rules

Replace the default rules with these production-ready rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - users can only read/update their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      // Admins can read all users
      allow read: if request.auth != null && 
                     exists(/databases/$(database)/documents/users/$(request.auth.uid)) &&
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.userType == 'admin';
      // Admins can create new users
      allow create: if request.auth != null && 
                       exists(/databases/$(database)/documents/users/$(request.auth.uid)) &&
                       get(/databases/$(database)/documents/users/$(request.auth.uid)).data.userType == 'admin';
    }
    
    // Classes collection - teachers can access their own classes
    match /classes/{classId} {
      allow read, write: if request.auth != null && 
                            resource.data.teacherId == request.auth.uid;
      allow create: if request.auth != null && 
                       request.resource.data.teacherId == request.auth.uid;
      // Admins can access all classes
      allow read, write: if request.auth != null && 
                            exists(/databases/$(database)/documents/users/$(request.auth.uid)) &&
                            get(/databases/$(database)/documents/users/$(request.auth.uid)).data.userType == 'admin';
    }
    
    // Students collection - teachers can access their students
    match /students/{studentId} {
      allow read, write: if request.auth != null && 
                            resource.data.teacherId == request.auth.uid;
      allow create: if request.auth != null && 
                       request.resource.data.teacherId == request.auth.uid;
      // Admins can access all students
      allow read, write: if request.auth != null && 
                            exists(/databases/$(database)/documents/users/$(request.auth.uid)) &&
                            get(/databases/$(database)/documents/users/$(request.auth.uid)).data.userType == 'admin';
    }
    
    // Lesson Plans collection - teachers can access their own lesson plans
    match /lessonPlans/{lessonId} {
      allow read, write: if request.auth != null && 
                            resource.data.teacherId == request.auth.uid;
      allow create: if request.auth != null && 
                       request.resource.data.teacherId == request.auth.uid;
    }
    
    // Messages collection - users can access messages sent to them
    match /messages/{messageId} {
      allow read: if request.auth != null && 
                     (resource.data.recipientId == request.auth.uid || 
                      resource.data.senderId == request.auth.uid);
      allow write: if request.auth != null && 
                      resource.data.senderId == request.auth.uid;
      allow create: if request.auth != null && 
                       request.resource.data.senderId == request.auth.uid;
    }
    
    // Feedback collection - teachers can access their feedback
    match /feedback/{feedbackId} {
      allow read: if request.auth != null && 
                     resource.data.teacherId == request.auth.uid;
      allow create: if request.auth != null;
      // Admins can access all feedback
      allow read, write: if request.auth != null && 
                            exists(/databases/$(database)/documents/users/$(request.auth.uid)) &&
                            get(/databases/$(database)/documents/users/$(request.auth.uid)).data.userType == 'admin';
    }
    
    // Performance collection - teachers can access their performance data
    match /performance/{performanceId} {
      allow read, write: if request.auth != null && 
                            resource.data.teacherId == request.auth.uid;
      allow create: if request.auth != null && 
                       request.resource.data.teacherId == request.auth.uid;
      // Admins can access all performance data
      allow read: if request.auth != null && 
                     exists(/databases/$(database)/documents/users/$(request.auth.uid)) &&
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.userType == 'admin';
    }
    
    // Reports, notifications - similar patterns based on user access
    match /reports/{reportId} {
      allow read, write: if request.auth != null;
    }
    
    match /notifications/{notificationId} {
      allow read: if request.auth != null && 
                     resource.data.recipientId == request.auth.uid;
      allow create: if request.auth != null;
    }
  }
}
```

### 5. Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to "Your apps" section
3. Click "Add app" > Web app (</> icon)
4. Register your app with name: `GuruTrack`
5. Copy the Firebase configuration object

### 6. Configure Environment Variables

1. In your project root, create `.env` file (copy from `.env.template`)
2. Replace the values with your Firebase configuration:

```env
# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your-actual-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-actual-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-actual-sender-id
REACT_APP_FIREBASE_APP_ID=your-actual-app-id

# Development Options
NODE_ENV=production
```

### 7. Initialize Application with Sample Data

The app will automatically detect if the database is empty and offer to seed it with sample data including:

- **Default Admin Account**: 
  - Email: `admin@gurutrack.com`
  - Password: `Admin@123`

- **Sample Teacher Accounts**:
  - Sarah Johnson: `sarah.johnson@gurutrack.com` / `Teacher@123`
  - Michael Chen: `mike.chen@gurutrack.com` / `Teacher@123`

- **Sample Data**: Classes, students, lesson plans, performance metrics

### 8. Production Deployment Checklist

- [ ] Firebase project created and configured
- [ ] Authentication enabled (Email/Password)
- [ ] Firestore database created with security rules
- [ ] Environment variables configured
- [ ] App built and tested locally
- [ ] Firebase Hosting or your preferred hosting configured

### 9. Security Best Practices

1. **Environment Variables**: Never commit `.env` files to version control
2. **API Keys**: Restrict Firebase API keys to your domain
3. **Security Rules**: Review and test Firestore rules thoroughly
4. **User Permissions**: Implement proper role-based access
5. **Backup**: Setup automated Firestore backups
6. **Monitoring**: Enable Firebase Performance Monitoring

### 10. Scaling Considerations

- **Firestore Limits**: Be aware of read/write limits
- **Indexing**: Create composite indexes for complex queries
- **Functions**: Consider Firebase Functions for server-side logic
- **Storage**: Setup Firebase Storage for file uploads
- **Analytics**: Enable Firebase Analytics for user insights

## 🚨 Important Notes

1. **First Login**: Use the default admin account to create additional users
2. **Email Verification**: Consider enabling email verification in production
3. **Password Policy**: Implement strong password requirements
4. **Data Migration**: If you have existing data, create migration scripts
5. **Testing**: Test thoroughly with different user roles before launch

## 🆘 Troubleshooting

### Common Issues:

1. **"Permission Denied" Errors**: Check Firestore security rules
2. **Authentication Fails**: Verify Firebase config and API keys
3. **Build Errors**: Ensure all environment variables are set
4. **Network Errors**: Check Firebase project status and quotas

### Support:
- Firebase Documentation: https://firebase.google.com/docs
- GuruTrack Support: Contact your development team

---

**Your GuruTrack application is now ready for production! 🎉**