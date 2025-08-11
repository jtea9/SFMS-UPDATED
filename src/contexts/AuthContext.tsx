import React, { createContext, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  user: any;
  userType: 'admin' | 'student' | 'staff' | null;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signInStudent: (registrationNumber: string) => Promise<{ error: any }>;
  signInStaff: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [userType, setUserType] = useState<'admin' | 'student' | 'staff' | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('sfms_user');
    const savedUserType = localStorage.getItem('sfms_user_type');
    
    if (savedUser && savedUserType) {
      setUser(JSON.parse(savedUser));
      setUserType(savedUserType as 'admin' | 'student' | 'staff');
    }
    
    setLoading(false);
  }, []);

  const signIn = async (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    
    if (cleanEmail === 'admin' && cleanPassword === 'admin123') {
      const mockUser = {
        id: 'admin-demo',
        email: 'admin@sfms.edu.ng',
        user_metadata: { user_type: 'admin', full_name: 'Admin User' }
      };
      setUser(mockUser);
      setUserType('admin');
      localStorage.setItem('sfms_user', JSON.stringify(mockUser));
      localStorage.setItem('sfms_user_type', 'admin');
      return { error: null };
    }
    
    return { error: { message: 'Invalid credentials. Use: admin / admin123' } };
  };

  const signInStudent = async (registrationNumber: string) => {
    const cleanRegNumber = registrationNumber.trim().toUpperCase();
    
    if (cleanRegNumber === 'SFMS2024001') {
      const mockUser = {
        id: 'student-demo',
        email: 'sfms2024001@student.sfms.edu.ng',
        user_metadata: { 
          user_type: 'student', 
          registration_number: cleanRegNumber,
          full_name: 'Demo Student'
        }
      };
      setUser(mockUser);
      setUserType('student');
      localStorage.setItem('sfms_user', JSON.stringify(mockUser));
      localStorage.setItem('sfms_user_type', 'student');
      return { error: null };
    }
    
    return { error: { message: 'Invalid registration number. Use: SFMS2024001' } };
  };

  const signInStaff = async (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    
    if (cleanEmail === 'staff' && cleanPassword === 'staff123') {
      const mockUser = {
        id: 'staff-demo',
        email: 'staff@sfms.edu.ng',
        user_metadata: { 
          user_type: 'staff', 
          full_name: 'Demo Staff'
        }
      };
      setUser(mockUser);
      setUserType('staff');
      localStorage.setItem('sfms_user', JSON.stringify(mockUser));
      localStorage.setItem('sfms_user_type', 'staff');
      return { error: null };
    }
    
    return { error: { message: 'Invalid credentials. Use: staff / staff123' } };
  };

  const signOut = async () => {
    setUser(null);
    setUserType(null);
    localStorage.removeItem('sfms_user');
    localStorage.removeItem('sfms_user_type');
  };

  return (
    <AuthContext.Provider value={{
      user,
      userType,
      signIn,
      signInStudent,
      signInStaff,
      signOut,
      loading,
    }}>
      {children}
    </AuthContext.Provider>
  );
}