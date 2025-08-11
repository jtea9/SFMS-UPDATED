import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { resultService } from '../../services/resultService';
import { Result, Student } from '../../types';

export function ResultApproval() {
  const { user } = useAuth();
  const [pendingResults, setPendingResults] = useState<Result[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [resultsData, studentsData] = await Promise.all([
        resultService.getPendingResults(),
        resultService.getAllStudents()
      ]);
      setPendingResults(resultsData);
      setStudents(studentsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStudentName = (studentId: string): string => {
    const student = students.find(s => s.id === studentId);
    return student ? student.full_name : 'Unknown Student';
  };

  const getStudentRegNumber = (studentId: string): string => {
    const student = students.find(s => s.id === studentId);
    return student ? student.registration_number : 'N/A';
  };

  const handleApprove = async (resultId: string) => {
    try {
      await resultService.approveResult(resultId, user?.id || 'admin-demo');
      await fetchData(); // Refresh the list
      alert('Result approved successfully!');
    } catch (error) {
      console.error('Error approving result:', error);
      alert('Error approving result. Please try again.');
    }
  };

  const handleReject = async (resultId: string) => {
    if (!confirm('Are you sure you want to reject this result?')) return;
    
    try {
      await resultService.rejectResult(resultId, user?.id || 'admin-demo');
      await fetchData(); // Refresh the list
      alert('Result rejected successfully!');
    } catch (error) {
      console.error('Error rejecting result:', error);
      alert('Error rejecting result. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-school-navy mx-auto mb-4"></div>
        <p className="text-school-gray-600">Loading pending results...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="flex items-center mb-6">
        <Clock className="h-8 w-8 text-school-gold mr-3" />
        <h2 className="text-2xl font-serif font-bold text-school-navy">Pending Results Approval</h2>
      </div>

      {pendingResults.length === 0 ? (
        <div className="text-center py-12">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <p className="text-school-gray-600 text-lg">No pending results to review!</p>
          <p className="text-school-gray-500 text-sm">All uploaded results have been processed.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {pendingResults.map((result) => (
            <div key={result.id} className="border border-school-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <User className="h-5 w-5 text-school-blue" />
                    <h3 className="text-lg font-semibold text-school-navy">
                      {getStudentName(result.student_id)}
                    </h3>
                    <span className="px-3 py-1 bg-school-blue text-white rounded-full text-sm">
                      {getStudentRegNumber(result.student_id)}
                    </span>
                  </div>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-school-gray-700">Subject:</span>
                      <p className="text-school-navy font-semibold">{result.subject}</p>
                    </div>
                    <div>
                      <span className="font-medium text-school-gray-700">Score:</span>
                      <p className="text-school-navy font-semibold">{result.score}/100</p>
                    </div>
                    <div>
                      <span className="font-medium text-school-gray-700">Grade:</span>
                      <p className={`font-bold ${
                        result.grade === 'A' ? 'text-green-600' :
                        result.grade === 'B' ? 'text-blue-600' :
                        result.grade === 'C' ? 'text-yellow-600' :
                        result.grade === 'D' ? 'text-orange-600' :
                        'text-red-600'
                      }`}>{result.grade}</p>
                    </div>
                    <div>
                      <span className="font-medium text-school-gray-700">Term:</span>
                      <p className="text-school-navy">{result.term}</p>
                    </div>
                  </div>
                  
                  <div className="mt-3 text-sm text-school-gray-600">
                    <p><strong>Academic Year:</strong> {result.academic_year}</p>
                    <p><strong>Uploaded:</strong> {new Date(result.created_at).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleApprove(result.id)}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-all duration-300 flex items-center"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(result.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-all duration-300 flex items-center"
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}