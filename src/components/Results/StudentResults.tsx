import React, { useState, useEffect } from 'react';
import { BookOpen, TrendingUp, Award, Calendar } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { resultService } from '../../services/resultService';
import { Result, Student } from '../../types';

export function StudentResults() {
  const { user } = useAuth();
  const [results, setResults] = useState<Result[]>([]);
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudentData();
  }, [user]);

  const fetchStudentData = async () => {
    if (!user?.user_metadata?.registration_number) return;

    try {
      // Get student info
      const studentData = await resultService.getStudentByRegNumber(
        user.user_metadata.registration_number
      );
      
      if (studentData) {
        setStudent(studentData);
        // Get approved results only
        const resultsData = await resultService.getResultsByStudent(studentData.id);
        setResults(resultsData);
      }
    } catch (error) {
      console.error('Error fetching student data:', error);
    } finally {
      setLoading(false);
    }
  };

  const groupedResults = results.reduce((acc, result) => {
    const key = `${result.term} - ${result.academic_year}`;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(result);
    return acc;
  }, {} as Record<string, Result[]>);

  const calculateAverage = (results: Result[]): number => {
    if (results.length === 0) return 0;
    const total = results.reduce((sum, result) => sum + result.score, 0);
    return Math.round(total / results.length);
  };

  const getGradeColor = (grade: string): string => {
    switch (grade) {
      case 'A': return 'text-green-600 bg-green-100';
      case 'B': return 'text-blue-600 bg-blue-100';
      case 'C': return 'text-yellow-600 bg-yellow-100';
      case 'D': return 'text-orange-600 bg-orange-100';
      default: return 'text-red-600 bg-red-100';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-school-navy mx-auto mb-4"></div>
        <p className="text-school-gray-600">Loading your results...</p>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
        <p className="text-red-600">Student record not found. Please contact the admin.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Student Info Header */}
      <div className="bg-gradient-to-r from-school-navy to-school-blue text-white rounded-2xl p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold mb-2">Academic Results</h1>
            <p className="text-school-cream text-lg">
              {student.full_name} • {student.registration_number} • {student.class_level}
            </p>
          </div>
          <div className="bg-school-gold p-4 rounded-full">
            <BookOpen className="h-8 w-8 text-school-navy" />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center">
            <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-school-gray-500 text-sm">Total Subjects</p>
              <p className="text-2xl font-bold text-school-navy">{results.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <p className="text-school-gray-500 text-sm">Average Score</p>
              <p className="text-2xl font-bold text-school-navy">
                {results.length > 0 ? calculateAverage(results) : 0}%
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center">
            <Award className="h-8 w-8 text-school-gold mr-3" />
            <div>
              <p className="text-school-gray-500 text-sm">Best Grade</p>
              <p className="text-2xl font-bold text-school-navy">
                {results.length > 0 ? Math.max(...results.map(r => r.score)) : 0}%
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center">
            <Calendar className="h-8 w-8 text-purple-600 mr-3" />
            <div>
              <p className="text-school-gray-500 text-sm">Terms Completed</p>
              <p className="text-2xl font-bold text-school-navy">
                {Object.keys(groupedResults).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Results by Term */}
      <div className="bg-white rounded-2xl shadow-xl">
        <div className="px-8 py-6 border-b border-school-gray-200">
          <h2 className="text-2xl font-serif font-bold text-school-navy">Approved Results</h2>
          <p className="text-school-gray-600 mt-1">Only admin-approved results are displayed</p>
        </div>
        
        <div className="p-8">
          {Object.keys(groupedResults).length > 0 ? (
            <div className="space-y-8">
              {Object.entries(groupedResults).map(([termYear, termResults]) => (
                <div key={termYear}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-school-navy">{termYear}</h3>
                    <span className="text-school-gray-500 text-sm">
                      Average: {calculateAverage(termResults)}%
                    </span>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="min-w-full">
                      <thead>
                        <tr className="bg-school-gray-50">
                          <th className="px-6 py-3 text-left text-xs font-medium text-school-gray-500 uppercase tracking-wider">
                            Subject
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-school-gray-500 uppercase tracking-wider">
                            Score
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-school-gray-500 uppercase tracking-wider">
                            Grade
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-school-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-school-gray-200">
                        {termResults.map((result) => (
                          <tr key={result.id} className="hover:bg-school-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-school-navy">
                              {result.subject}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-school-navy">
                              <span className="font-semibold">{result.score}</span>/100
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getGradeColor(result.grade)}`}>
                                {result.grade}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                Approved
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="h-16 w-16 text-school-gray-400 mx-auto mb-4" />
              <p className="text-school-gray-500 text-lg">No approved results available yet.</p>
              <p className="text-school-gray-400 text-sm">Results will appear here once approved by admin.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}