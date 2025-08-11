import { Result, Student } from '../types';

// Mock data for demo purposes - stored in localStorage for persistence
const STORAGE_KEYS = {
  RESULTS: 'sfms_results',
  STUDENTS: 'sfms_students'
};

// Initialize default data
const initializeData = () => {
  if (!localStorage.getItem(STORAGE_KEYS.RESULTS)) {
    const defaultResults: Result[] = [
      {
        id: '1',
        student_id: 'student-demo',
        subject: 'Mathematics',
        score: 85,
        grade: 'A',
        term: 'First Term',
        academic_year: '2024/2025',
        status: 'approved',
        uploaded_by: 'staff-demo',
        approved_by: 'admin-demo',
        created_at: new Date().toISOString()
      },
      {
        id: '2',
        student_id: 'student-demo',
        subject: 'English Language',
        score: 78,
        grade: 'B',
        term: 'First Term',
        academic_year: '2024/2025',
        status: 'approved',
        uploaded_by: 'staff-demo',
        approved_by: 'admin-demo',
        created_at: new Date().toISOString()
      },
      {
        id: '3',
        student_id: 'student-demo',
        subject: 'Physics',
        score: 92,
        grade: 'A',
        term: 'First Term',
        academic_year: '2024/2025',
        status: 'pending',
        uploaded_by: 'staff-demo',
        created_at: new Date().toISOString()
      }
    ];
    localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(defaultResults));
  }

  if (!localStorage.getItem(STORAGE_KEYS.STUDENTS)) {
    const defaultStudents: Student[] = [
      {
        id: 'student-demo',
        registration_number: 'SFMS2024001',
        full_name: 'Demo Student',
        email: 'demo@student.com',
        phone: '+234-801-234-5678',
        class_level: 'SS 3',
        balance: 50000,
        created_at: new Date().toISOString()
      },
      {
        id: 'student-2',
        registration_number: 'SFMS2024002',
        full_name: 'John Adebayo',
        email: 'john@student.com',
        phone: '+234-802-345-6789',
        class_level: 'SS 2',
        balance: 75000,
        created_at: new Date().toISOString()
      }
    ];
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(defaultStudents));
  }
};

const getResults = (): Result[] => {
  initializeData();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.RESULTS) || '[]');
};

const getStudents = (): Student[] => {
  initializeData();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || '[]');
};

const saveResults = (results: Result[]) => {
  localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(results));
};

const saveStudents = (students: Student[]) => {
  localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
};

export const resultService = {
  // Get all results (admin view)
  getAllResults: async (): Promise<Result[]> => {
    return getResults();
  },

  // Get results by student (student view - only approved)
  getResultsByStudent: async (studentId: string): Promise<Result[]> => {
    const results = getResults();
    return results.filter(result => 
      result.student_id === studentId && result.status === 'approved'
    );
  },

  // Get results uploaded by staff (staff view)
  getResultsByStaff: async (staffId: string): Promise<Result[]> => {
    const results = getResults();
    return results.filter(result => result.uploaded_by === staffId);
  },

  // Get pending results (admin view)
  getPendingResults: async (): Promise<Result[]> => {
    const results = getResults();
    return results.filter(result => result.status === 'pending');
  },

  // Upload result (staff action)
  uploadResult: async (resultData: Omit<Result, 'id' | 'created_at' | 'status'>): Promise<Result> => {
    const results = getResults();
    const newResult: Result = {
      ...resultData,
      id: Date.now().toString(),
      status: 'pending',
      created_at: new Date().toISOString()
    };
    results.push(newResult);
    saveResults(results);
    return newResult;
  },

  // Approve result (admin action)
  approveResult: async (resultId: string, adminId: string): Promise<Result | null> => {
    const results = getResults();
    const resultIndex = results.findIndex(r => r.id === resultId);
    if (resultIndex !== -1) {
      results[resultIndex] = {
        ...results[resultIndex],
        status: 'approved',
        approved_by: adminId,
        updated_at: new Date().toISOString()
      };
      saveResults(results);
      return results[resultIndex];
    }
    return null;
  },

  // Reject result (admin action)
  rejectResult: async (resultId: string, adminId: string): Promise<Result | null> => {
    const results = getResults();
    const resultIndex = results.findIndex(r => r.id === resultId);
    if (resultIndex !== -1) {
      results[resultIndex] = {
        ...results[resultIndex],
        status: 'rejected',
        approved_by: adminId,
        updated_at: new Date().toISOString()
      };
      saveResults(results);
      return results[resultIndex];
    }
    return null;
  },

  // Get all students
  getAllStudents: async (): Promise<Student[]> => {
    return getStudents();
  },

  // Get student by registration number
  getStudentByRegNumber: async (regNumber: string): Promise<Student | null> => {
    const students = getStudents();
    return students.find(s => s.registration_number === regNumber) || null;
  },

  // Add new student
  addStudent: async (studentData: Omit<Student, 'id' | 'created_at'>): Promise<Student> => {
    const students = getStudents();
    const newStudent: Student = {
      ...studentData,
      id: Date.now().toString(),
      created_at: new Date().toISOString()
    };
    students.push(newStudent);
    saveStudents(students);
    return newStudent;
  }
};