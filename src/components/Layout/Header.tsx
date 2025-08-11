import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Menu, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const { user, userType, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <header className="bg-white shadow-2xl sticky top-0 z-50 border-b-4 border-school-gold">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3">
            <div className="logo-container flex items-center space-x-3">
              <img 
                src="/LOGO copy copy.png" 
                alt="Success Foundation Montessori School Logo" 
                className="h-16 w-16 object-contain animate-logo-entrance animate-logo-continuous"
              />
              <div className="animate-school-name-fade">
                <span className="text-xl font-serif font-bold text-school-navy">SUCCESS FOUNDATION</span>
                <div className="text-sm font-semibold text-school-blue">MONTESSORI SCHOOL</div>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-school-navy hover:text-school-blue transition-colors font-semibold text-lg">
              Home
            </Link>
            <Link to="/about" className="text-school-navy hover:text-school-blue transition-colors font-semibold text-lg">
              About
            </Link>
            <Link to="/staff" className="text-school-navy hover:text-school-blue transition-colors font-semibold text-lg">
              Staff
            </Link>
            <Link to="/apply" className="text-school-navy hover:text-school-blue transition-colors font-semibold text-lg">
              Apply
            </Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link
                  to={userType === 'admin' ? '/admin' : userType === 'staff' ? '/staff-dashboard' : '/student'}
                  className="text-school-blue hover:text-school-navy transition-colors font-bold text-lg"
                >
                  {userType === 'admin' ? 'Admin Dashboard' : userType === 'staff' ? 'Staff Dashboard' : 'Student Dashboard'}
                </Link>
                <button
                  onClick={handleSignOut}
                  className="bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition-all duration-300 hover:scale-105 font-semibold"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/admin-login"
                  className="text-school-navy hover:text-school-blue transition-colors font-semibold text-lg"
                >
                  Admin
                </Link>
                <Link
                  to="/staff-login"
                  className="text-school-navy hover:text-school-blue transition-colors font-semibold text-lg"
                >
                  Staff
                </Link>
                <Link
                  to="/student-login"
                  className="bg-school-gold text-school-navy px-6 py-3 rounded-xl hover:bg-school-gold/90 transition-all duration-300 hover:scale-105 font-bold"
                >
                  Student Portal
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-school-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6 text-school-navy" /> : <Menu className="h-6 w-6 text-school-navy" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-school-gray-200 bg-white">
            <div className="flex flex-col space-y-4">
              <Link to="/" className="text-school-navy hover:text-school-blue transition-colors font-semibold text-lg py-2">
                Home
              </Link>
              <Link to="/about" className="text-school-navy hover:text-school-blue transition-colors font-semibold text-lg py-2">
                About
              </Link>
              <Link to="/staff" className="text-school-navy hover:text-school-blue transition-colors font-semibold text-lg py-2">
                Staff
              </Link>
              <Link to="/apply" className="text-school-navy hover:text-school-blue transition-colors font-semibold text-lg py-2">
                Apply
              </Link>
              {user ? (
                <>
                  <Link
                    to={userType === 'admin' ? '/admin' : '/student'}
                    className="text-school-blue hover:text-school-navy transition-colors font-bold text-lg py-2"
                  >
                    {userType === 'admin' ? 'Admin Portal' : userType === 'staff' ? 'Staff Portal' : 'Student Portal'}
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition-all duration-300 font-semibold text-left"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/admin-login"
                    className="text-school-navy hover:text-school-blue transition-colors font-semibold text-lg py-2"
                  >
                    Admin Login
                  </Link>
                  <Link
                    to="/staff-login"
                    className="text-school-navy hover:text-school-blue transition-colors font-semibold text-lg py-2"
                  >
                    Staff Login
                  </Link>
                  <Link
                    to="/student-login"
                    className="bg-school-gold text-school-navy px-6 py-3 rounded-xl hover:bg-school-gold/90 transition-all duration-300 font-bold text-center"
                  >
                    Student Portal
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}