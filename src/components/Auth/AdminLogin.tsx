import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');


    const { error } = await signIn(email, password);
    
    if (error) {
      setError(error.message || 'Invalid credentials');
    } else {
      navigate('/admin');
    }
    
    setLoading(false);
  };

  const handleDemoLogin = () => {
    setEmail('admin');
    setPassword('admin123');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-school-gray-50 to-school-cream flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="logo-container flex items-center justify-center mb-6">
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
          <h2 className="text-3xl font-serif font-bold text-school-navy mb-2">Admin Portal</h2>
          <p className="text-school-gray-600">Sign in to access the admin dashboard</p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-2xl p-8 hover-lift">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl animate-fade-in">
                {error}
              </div>
            )}
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-school-gray-700 mb-2">
                Username or Email
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-school-gray-400" />
                <input
                  id="email"
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-school-gray-300 rounded-xl focus:ring-2 focus:ring-school-gold focus:border-transparent transition-all duration-300"
                  placeholder="Enter username or email"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-school-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-school-gray-400" />
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-school-gray-300 rounded-xl focus:ring-2 focus:ring-school-gold focus:border-transparent transition-all duration-300"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-school-navy hover:bg-school-blue text-white py-3 rounded-xl font-semibold hover:scale-105 focus:ring-2 focus:ring-school-gold focus:ring-offset-2 transition-all duration-300 disabled:opacity-50 btn-animate"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          
          <div className="mt-6 text-center text-sm text-school-gray-500">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-semibold text-blue-800 mb-2">Demo Admin Credentials:</p>
              <div className="space-y-1">
                <p className="text-xs text-blue-700">Username: <span className="font-mono bg-blue-100 px-2 py-1 rounded">admin</span></p>
                <p className="text-xs text-blue-700">Password: <span className="font-mono bg-blue-100 px-2 py-1 rounded">admin123</span></p>
              </div>
              <button
                type="button"
                onClick={handleDemoLogin}
                className="mt-2 text-xs text-blue-600 hover:text-blue-800 underline"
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