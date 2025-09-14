# Health Record Management System - Frontend

A comprehensive React.js frontend for a Health Record Management System designed specifically for migrant workers. This application provides an intuitive, accessible interface for managing health records, AI-powered health analysis, and health monitoring.

## 🚀 Features

### Core Functionality
- **Authentication**: OTP-based login system for secure access
- **Health Records Management**: Upload, view, and manage health documents
- **AI-Powered Analysis**: Heart disease detection using machine learning
- **Alerts & Notifications**: SMS/IVR alerts for health reminders
- **Profile Management**: Comprehensive user profile with health information
- **Multi-language Support**: English and Hindi language support

### AI/ML Features
- **Heart Disease Detection**: Real-time risk assessment using health parameters
- **OCR Processing**: Automatic text extraction from prescription images
- **Prescription Analysis**: Coming soon - automated medication analysis
- **Risk Prediction**: Coming soon - comprehensive health risk assessment

### Design & UX
- **Dark Theme**: Black and green color scheme for professional appearance
- **Responsive Design**: Mobile-first approach for accessibility
- **Smooth Animations**: Framer Motion for enhanced user experience
- **Accessibility**: Optimized for low-literacy users
- **Modern UI**: Clean, trustworthy interface with Tailwind CSS

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with custom dark theme
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Forms**: React Hook Form with Yup validation
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **State Management**: React Context API

## 📁 Project Structure

```
client/frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Layout.jsx      # Main layout with navigation
│   │   ├── ProtectedRoute.jsx
│   │   └── LanguageSelector.jsx
│   ├── contexts/           # React Context providers
│   │   ├── AuthContext.jsx
│   │   └── LanguageContext.jsx
│   ├── pages/              # Page components
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── HealthRecords.jsx
│   │   ├── UploadHealthRecord.jsx
│   │   ├── Alerts.jsx
│   │   ├── Profile.jsx
│   │   ├── MLModels.jsx
│   │   └── HeartDiseaseDetection.jsx
│   ├── services/           # API service layer
│   │   └── api.js
│   ├── utils/              # Utility functions
│   │   └── helpers.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
├── tailwind.config.js
├── vite.config.js
└── env.example
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on port 5000
- ML Flask service running on port 5001

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd final-sih/client/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   VITE_API_BASE_URL=http://localhost:5000
   VITE_ML_API_URL=http://localhost:5001
   VITE_SMS_API_KEY=your_sms_api_key_here
   VITE_SMS_SENDER_ID=HEALTH
   VITE_TRANSLATE_API_KEY=your_translate_api_key_here
   VITE_NODE_ENV=development
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🔧 Configuration

### Backend Integration

The frontend is designed to work with the provided backend structure:

- **Authentication**: `/auth/otp`, `/auth/verify`
- **User Management**: `/user/:id`
- **Health Records**: `/health/upload`, `/health/:userId`
- **Alerts**: `/alert/list`, `/alert/sms`, `/alert/ivr`
- **Dashboard**: `/dashboard/admin-stats`, `/dashboard/ngo-monitoring`
- **ML Models**: `/ml/heart-disease`

### ML Model Integration

The Heart Disease Detection feature integrates with the Flask ML service:

- **ML Service**: Flask app running on port 5001
- **Model File**: `heart_rf_model.pkl` in backend `ml_model` folder
- **API Endpoint**: `/ml/heart-disease` (proxied through backend)
- **Direct ML API**: `/predict` (direct to Flask service)

## 📱 Pages & Features

### 1. Login Page
- OTP-based authentication
- Phone number validation
- Demo credentials provided
- Multi-language support

### 2. Dashboard
- Welcome overview with user stats
- Quick action cards
- Recent activity feed
- Health insights and trends

### 3. Health Records
- View all health records
- Search and filter functionality
- OCR processing status
- File download and management

### 4. Upload Health Record
- File upload with drag & drop
- OCR text extraction
- Form auto-population from OCR
- Support for JPEG, PNG, PDF files

### 5. ML Models
- Heart Disease Detection (Active)
- Prescription Analysis (Coming Soon)
- Risk Prediction (Coming Soon)
- Model information and accuracy

### 6. Heart Disease Detection
- 13-parameter health form
- Real-time risk assessment
- Confidence scoring
- Health recommendations
- Mock data for testing

### 7. Alerts
- Health reminders and notifications
- SMS/IVR alert management
- Priority-based filtering
- Read/unread status tracking

### 8. Profile
- Personal information management
- Health details and medical history
- Emergency contact information
- Account settings

## 🎨 Design System

### Color Palette
- **Primary**: Green (#22c55e) - Buttons, highlights, success states
- **Dark**: Black/Gray scale - Backgrounds, text
- **Accent**: Various colors for different states and categories

### Typography
- **Font**: Inter (Google Fonts)
- **Sizes**: Responsive text scaling
- **Weights**: 300, 400, 500, 600, 700

### Components
- **Buttons**: Primary, Secondary, Outline variants
- **Cards**: Consistent padding and shadows
- **Forms**: Styled inputs with validation
- **Navigation**: Sidebar with mobile responsiveness

## 🔌 API Integration

### Authentication Flow
```javascript
// Send OTP
const result = await authService.sendOTP(phoneNumber)

// Verify OTP and login
const result = await authService.verifyOTP(phoneNumber, otp)
```

### Health Records
```javascript
// Upload health record
const formData = new FormData()
formData.append('file', file)
formData.append('doctorName', doctorName)
const result = await healthService.uploadHealthRecord(formData)

// Get health records
const records = await healthService.getHealthRecords(userId)
```

### ML Prediction
```javascript
// Heart disease prediction
const features = [age, sex, chestPain, bloodPressure, ...]
const result = await mlService.predictHeartDisease(features)
```

## 🌐 Internationalization

The application supports multiple languages:

- **English**: Default language
- **Hindi**: Full translation support
- **Extensible**: Easy to add more languages

Language switching is available in the top navigation bar.

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Responsive grid layouts
- **Desktop**: Full-featured desktop experience
- **Touch Friendly**: Large touch targets for mobile

## 🔒 Security Features

- **JWT Authentication**: Secure token-based auth
- **Protected Routes**: Route-level access control
- **Input Validation**: Client-side form validation
- **File Upload Security**: Type and size validation
- **HTTPS Ready**: Production-ready security headers

## 🧪 Testing & Development

### Mock Data
The application includes comprehensive mock data for development:

- **User Profiles**: Sample migrant worker profiles
- **Health Records**: Mock prescriptions and lab reports
- **Alerts**: Sample health reminders and notifications
- **ML Predictions**: Mock heart disease risk assessments

### Demo Credentials
- **Phone Number**: Any 10-digit number
- **OTP**: 123456

## 🚀 Deployment

### Environment Variables
Ensure all environment variables are set for production:

```env
VITE_API_BASE_URL=https://your-api-domain.com
VITE_ML_API_URL=https://your-ml-api-domain.com
VITE_SMS_API_KEY=your_production_sms_key
VITE_TRANSLATE_API_KEY=your_production_translate_key
VITE_NODE_ENV=production
```

### Build Optimization
- **Code Splitting**: Automatic route-based splitting
- **Asset Optimization**: Compressed images and fonts
- **Bundle Analysis**: Use `npm run build` to analyze bundle size

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

1. Check the documentation
2. Review the API integration guide
3. Test with mock data first
4. Ensure backend services are running

## 🔮 Future Enhancements

### Planned Features
- **Prescription Analysis**: Automated medication analysis
- **Risk Prediction**: Comprehensive health risk assessment
- **Telemedicine Integration**: Video consultation features
- **Health Tracking**: Daily health monitoring
- **Family Health**: Multi-user family health management
- **Offline Support**: PWA capabilities for offline access

### Technical Improvements
- **Performance**: Code splitting and lazy loading
- **Accessibility**: Enhanced screen reader support
- **Testing**: Comprehensive test coverage
- **Monitoring**: Error tracking and analytics
- **Caching**: Intelligent data caching strategies

---

**Note**: This frontend is designed to work seamlessly with the provided backend structure. Ensure all backend services are running and properly configured before testing the full functionality.