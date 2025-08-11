import React, { useState, useEffect } from 'react';
import { Upload, User, BookOpen } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { resultService } from '../../services/resultService';
import { Student } from '../../types';

export function ResultUpload() {
  const { user } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [formData, setFormData] = useState({
    student_id: '',
    subject: '',
    score: '',
    grade: '',
    term: '',
    academic_year: '2024/2025'
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const studentsData = await resultService.getAllStudents();
      setStudents(studentsData);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const calculateGrade = (score: number): string => {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  const handleScoreChange = (score: string) => {
    const numScore = parseInt(score);
    setFormData({
      ...formData,
      score,
      grade: isNaN(numScore) ? '' : calculateGrade(numScore)
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      await resultService.uploadResult({
        student_id: formData.student_id,
        subject: formData.subject,
        score: parseInt(formData.score),
        grade: formData.grade,
        term: formData.term,
        academic_year: formData.academic_year,
        uploaded_by: user?.id || 'staff-demo'
      });

      setSuccess(true);
      setFormData({
        student_id: '',
        subject: '',
        score: '',
        grade: '',
        term: '',
        academic_year: '2024/2025'
      });
      
      // Auto-hide success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Error uploading result:', error);
      alert('Error uploading result. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="flex items-center mb-6">
        <Upload className="h-8 w-8 text-school-gold mr-3" />
        <h2 className="text-2xl font-serif font-bold text-school-navy">Upload Student Result</h2>
      </div>

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl mb-6">
          Result uploaded successfully! It's now pending admin approval.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-school-gray-700 mb-2">
              Select Student
            </label>
            <select
              required
              value={formData.student_id}
              onChange={(e) => setFormData({ ...formData, student_id: e.target.value })}
              className="w-full px-4 py-3 border border-school-gray-300 rounded-xl focus:ring-2 focus:ring-school-gold focus:border-transparent"
            >
              <option value="">Choose a student</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.full_name} ({student.registration_number})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-school-gray-700 mb-2">
              Subject
            </label>
            <input
              type="text"
              required
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full px-4 py-3 border border-school-gray-300 rounded-xl focus:ring-2 focus:ring-school-gold focus:border-transparent"
              placeholder="e.g., Mathematics"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-school-gray-700 mb-2">
              Score (0-100)
            </label>
            <input
              type="number"
              required
              min="0"
              max="100"
              value={formData.score}
              onChange={(e) => handleScoreChange(e.target.value)}
              className="w-full px-4 py-3 border border-school-gray-300 rounded-xl focus:ring-2 focus:ring-school-gold focus:border-transparent"
              placeholder="85"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-school-gray-700 mb-2">
              Grade (Auto-calculated)
            </label>
            <input
              type="text"
              value={formData.grade}
              readOnly
              className="w-full px-4 py-3 border border-school-gray-300 rounded-xl bg-school-gray-50 text-school-gray-600"
              placeholder="A"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-school-gray-700 mb-2">
              Term
            </label>
            <select
              required
              value={formData.term}
              onChange={(e) => setFormData({ ...formData, term: e.target.value })}
              className="w-full px-4 py-3 border border-school-gray-300 rounded-xl focus:ring-2 focus:ring-school-gold focus:border-transparent"
            >
              <option value="">Select Term</option>
              <option value="First Term">First Term</option>
              <option value="Second Term">Second Term</option>
              <option value="Third Term">Third Term</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-school-gray-700 mb-2">
            Academic Year
          </label>
          <input
            type="text"
            required
            value={formData.academic_year}
            onChange={(e) => setFormData({ ...formData, academic_year: e.target.value })}
            className="w-full px-4 py-3 border border-school-gray-300 rounded-xl focus:ring-2 focus:ring-school-gold focus:border-transparent"
            placeholder="2024/2025"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-school-navy hover:bg-school-blue text-white py-4 rounded-xl font-semibold hover:scale-105 transition-all duration-300 disabled:opacity-50"
        >
          {loading ? 'Uploading Result...' : 'Upload Result for Admin Approval'}
        </button>
      </form>
    </div>
  );
}