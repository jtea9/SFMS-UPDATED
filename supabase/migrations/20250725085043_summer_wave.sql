/*
  # Create School Management Database

  1. New Tables
    - `students`
      - `id` (uuid, primary key)
      - `registration_number` (text, unique)
      - `full_name` (text)
      - `email` (text)
      - `phone` (text)
      - `class_level` (text)
      - `balance` (numeric)
      - `created_at` (timestamp)
    
    - `staff`
      - `id` (uuid, primary key)
      - `email` (text, unique)
      - `full_name` (text)
      - `position` (text)
      - `phone` (text)
      - `department` (text)
      - `hire_date` (date)
      - `is_active` (boolean)
      - `profile_image` (text)
      - `bio` (text)
      - `qualifications` (text array)
      - `is_board_member` (boolean)
      - `created_at` (timestamp)
    
    - `results`
      - `id` (uuid, primary key)
      - `student_id` (uuid, foreign key)
      - `subject` (text)
      - `score` (integer)
      - `grade` (text)
      - `term` (text)
      - `academic_year` (text)
      - `created_at` (timestamp)
    
    - `testimonials`
      - `id` (uuid, primary key)
      - `student_name` (text)
      - `message` (text)
      - `image_url` (text)
      - `is_active` (boolean)
      - `created_at` (timestamp)
    
    - `applications`
      - `id` (uuid, primary key)
      - `type` (text)
      - `full_name` (text)
      - `email` (text)
      - `phone` (text)
      - `address` (text)
      - `previous_school` (text)
      - `desired_class` (text)
      - `status` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
*/

-- Create students table
CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_number text UNIQUE NOT NULL,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  class_level text NOT NULL,
  balance numeric DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create staff table
CREATE TABLE IF NOT EXISTS staff (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  position text NOT NULL,
  phone text NOT NULL,
  department text NOT NULL,
  hire_date date NOT NULL,
  is_active boolean DEFAULT true,
  profile_image text,
  bio text,
  qualifications text[] DEFAULT '{}',
  is_board_member boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create results table
CREATE TABLE IF NOT EXISTS results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES students(id) ON DELETE CASCADE,
  subject text NOT NULL,
  score integer NOT NULL CHECK (score >= 0 AND score <= 100),
  grade text NOT NULL,
  term text NOT NULL,
  academic_year text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  message text NOT NULL,
  image_url text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create applications table
CREATE TABLE IF NOT EXISTS applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('admission', 'waec', 'neco')),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  previous_school text,
  desired_class text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE results ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

-- Create policies for students table
CREATE POLICY "Students can read own data"
  ON students
  FOR SELECT
  TO authenticated
  USING (auth.uid()::text = id::text);

CREATE POLICY "Admins can manage students"
  ON students
  FOR ALL
  TO authenticated
  USING (auth.jwt() ->> 'user_type' = 'admin');

-- Create policies for staff table
CREATE POLICY "Staff can read own data"
  ON staff
  FOR SELECT
  TO authenticated
  USING (auth.uid()::text = id::text OR auth.jwt() ->> 'user_type' = 'admin');

CREATE POLICY "Admins can manage staff"
  ON staff
  FOR ALL
  TO authenticated
  USING (auth.jwt() ->> 'user_type' = 'admin');

CREATE POLICY "Public can read active staff"
  ON staff
  FOR SELECT
  TO anon
  USING (is_active = true);

-- Create policies for results table
CREATE POLICY "Students can read own results"
  ON results
  FOR SELECT
  TO authenticated
  USING (student_id::text = auth.uid()::text);

CREATE POLICY "Admins can manage results"
  ON results
  FOR ALL
  TO authenticated
  USING (auth.jwt() ->> 'user_type' = 'admin');

-- Create policies for testimonials table
CREATE POLICY "Public can read active testimonials"
  ON testimonials
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Admins can manage testimonials"
  ON testimonials
  FOR ALL
  TO authenticated
  USING (auth.jwt() ->> 'user_type' = 'admin');

-- Create policies for applications table
CREATE POLICY "Anyone can create applications"
  ON applications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can manage applications"
  ON applications
  FOR ALL
  TO authenticated
  USING (auth.jwt() ->> 'user_type' = 'admin');

-- Insert permanent board members
INSERT INTO staff (
  email,
  full_name,
  position,
  phone,
  department,
  hire_date,
  is_active,
  profile_image,
  bio,
  qualifications,
  is_board_member
) VALUES 
(
  'proprietor@sfms.edu.ng',
  'Dr. Emmanuel Adebayo',
  'Proprietor',
  '+234-803-100-0001',
  'Board of Directors',
  '1997-01-01',
  true,
  'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  'Visionary leader and founder of Success Foundation Montessori School. With over 28 years of experience in educational leadership, Dr. Adebayo has dedicated his life to building competent and incorruptible leaders through excellence in education.',
  ARRAY[
    'Ph.D Educational Leadership - University of Lagos',
    'M.Ed School Administration - University of Ibadan',
    'B.Ed Mathematics Education - University of Nigeria',
    'Educational Management Certificate - Harvard Graduate School'
  ],
  true
),
(
  'proprietress@sfms.edu.ng',
  'Mrs. Grace Adebayo',
  'Proprietress',
  '+234-803-100-0002',
  'Board of Directors',
  '1997-01-01',
  true,
  'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
  'Co-founder and educational pioneer committed to nurturing young minds through the Montessori methodology. Mrs. Adebayo brings extensive experience in child development and educational psychology to the institution.',
  ARRAY[
    'M.Ed Child Development - University of Lagos',
    'B.Ed Early Childhood Education - University of Benin',
    'Montessori Teaching Diploma - London Montessori Centre',
    'Child Psychology Certificate - Cambridge University'
  ],
  true
);

-- Insert sample data for testing
INSERT INTO students (
  registration_number,
  full_name,
  email,
  phone,
  class_level,
  balance
) VALUES 
(
  'SFMS2024001',
  'Demo Student',
  'demo@student.com',
  '+234-801-234-5678',
  'SS 3',
  50000
);

INSERT INTO testimonials (
  student_name,
  message,
  is_active
) VALUES 
(
  'Adebayo Johnson',
  'Success Foundation Montessori School has been instrumental in shaping my academic journey. The teachers are dedicated and the learning environment is exceptional.',
  true
),
(
  'Fatima Abdullahi',
  'The Montessori approach at SFMS has helped me develop critical thinking skills and independence. The school truly lives up to its motto.',
  true
),
(
  'Chinedu Okafor',
  'I love the way our teachers make learning fun and interactive. The school facilities are modern and the academic support is outstanding.',
  true
);