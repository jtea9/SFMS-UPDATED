import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from 'lucide-react';
import { GraduationCap } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function StudentLogin() {
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signInStudent } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error } = await signInStudent(registrationNumber);
    
    if (error) {
      setError(error.message || 'Invalid registration number');
    } else {
      navigate('/student');
    }
    
    setLoading(false);
  };

  const handleDemoLogin = () => {
    setRegistrationNumber('SFMS2024001');
  };
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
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
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Student Portal</h2>
          <p className="text-gray-600">Enter your registration number to access your results</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}
            
            <div>
              <label htmlFor="regNumber" className="block text-sm font-medium text-gray-700 mb-2">
                Registration Number
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="regNumber"
                  type="text"
                  required
                  value={registrationNumber}
                  onChange={(e) => setRegistrationNumber(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent uppercase"
                  placeholder="STU2024001"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-school-navy hover:bg-school-blue text-white py-3 rounded-xl font-semibold hover:scale-105 focus:ring-2 focus:ring-school-gold focus:ring-offset-2 transition-all duration-300 disabled:opacity-50 btn-animate"
            >
              {loading ? 'Accessing Portal...' : 'Access Portal'}
            </button>
          </form>
          
          <div className="mt-6 text-center text-sm text-gray-500">
            <p>Enter your school-issued registration number to access your portal</p>
            <div className="mt-3 bg-purple-50 border border-purple-200 rounded-lg p-3">
              <p className="text-sm font-semibold text-purple-800 mb-1">Demo Login Credentials:</p>
              <p className="text-xs text-purple-700">Registration Number: <span className="font-mono bg-purple-100 px-1 rounded">SFMS2024001</span></p>
              <button
                type="button"
                onClick={handleDemoLogin}
                className="mt-2 text-xs text-purple-600 hover:text-purple-800 underline"
              >
                Click to auto-fill demo credentials
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}