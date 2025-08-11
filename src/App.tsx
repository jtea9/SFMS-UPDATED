import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Header } from './components/Layout/Header';
import { Footer } from './components/Layout/Footer';
import { HomePage } from './components/Home/HomePage';
import { AdminLogin } from './components/Auth/AdminLogin';
import { StudentLogin } from './components/Auth/StudentLogin';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { StudentDashboard } from './components/Student/StudentDashboard';
import { StaffLogin } from './components/Auth/StaffLogin';
import { StaffDashboard } from './components/Staff/StaffDashboard';
import { ApplicationForm } from './components/Applications/ApplicationForm';
import { AboutSection } from './components/Home/AboutSection';
import { StaffPage } from './components/Staff/StaffPage';

function ProtectedRoute({ 
  children, 
  requiredUserType 
}: { 
  children: React.ReactNode;
  requiredUserType: 'admin' | 'student' | 'staff';
}) {
  const { user, userType, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="logo-container flex items-center justify-center mb-4">
            <img 
              src="/LOGO copy copy.png" 
              alt="Success Foundation Montessori School Logo" 
              className="h-16 w-16 object-contain animate-logo-entrance animate-logo-continuous mr-3"
            />
            <div className="animate-school-name-fade">
              <span className="text-lg font-serif font-bold text-school-navy">SUCCESS FOUNDATION</span>
              <div className="text-xs font-semibold text-school-blue">MONTESSORI SCHOOL</div>
            </div>
          </div>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-school-navy mx-auto"></div>
        </div>
      </div>
    );
  }

  if (!user || userType !== requiredUserType) {
    const loginPath = requiredUserType === 'admin' ? '/admin-login' : 
                     requiredUserType === 'staff' ? '/staff-login' : '/student-login';
    return <Navigate to={loginPath} />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutSection />} />
          <Route path="/staff" element={<StaffPage />} />
          <Route path="/apply" element={<ApplicationForm />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/student-login" element={<StudentLogin />} />
          <Route path="/staff-login" element={<StaffLogin />} />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute requiredUserType="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student" 
            element={
              <ProtectedRoute requiredUserType="student">
                <StudentDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/staff-dashboard" 
            element={
              <ProtectedRoute requiredUserType="staff">
                <StaffDashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;