export interface Student {
  id: string;
  registration_number: string;
  full_name: string;
  email: string;
  phone: string;
  class_level: string;
  balance: number;
  created_at: string;
}

export interface Result {
  id: string;
  student_id: string;
  subject: string;
  score: number;
  grade: string;
  term: string;
  academic_year: string;
  status: 'pending' | 'approved' | 'rejected';
  uploaded_by: string;
  approved_by?: string;
  created_at: string;
  updated_at?: string;
}

export interface Testimonial {
  id: string;
  student_name: string;
  message: string;
  image_url?: string;
  is_active: boolean;
  created_at: string;
}

export interface Application {
  id: string;
  type: 'admission' | 'waec' | 'neco';
  full_name: string;
  email: string;
  phone: string;
  address: string;
  previous_school?: string;
  desired_class?: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export interface Admin {
  id: string;
  email: string;
  full_name: string;
}

export interface Staff {
  id: string;
  email: string;
  full_name: string;
  position: string;
  sub_position?: string;
  phone: string;
  department: string;
  hire_date: string;
  is_active: boolean;
  profile_image?: string;
  bio?: string;
  qualifications: string[];
  is_board_member?: boolean;
  created_at: string;
}