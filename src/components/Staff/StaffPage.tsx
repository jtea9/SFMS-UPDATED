import React, { useEffect, useState } from 'react';
import { Mail, Phone, Award, Users, Calendar, MapPin, User, BookOpen, GraduationCap } from 'lucide-react';
import type { Staff } from '../../types';

export function StaffPage() {
  const [staffMembers, setStaffMembers] = useState<Staff[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStaffMembers();
  }, []);

  const fetchStaffMembers = async () => {
    // Use sample staff data for demo
    const sampleStaff: Staff[] = [
      // Board Members (Proprietor and Proprietress)
      {
        id: 'proprietor-1',
        email: 'hassan.alfaki@sfms.edu.ng',
        full_name: 'Mr. Hassan Al-Faki Mohammed',
        position: 'Proprietor',
        sub_position: 'Head of Operations',
        phone: '+234-803-100-0001',
        department: 'Board of Directors',
        hire_date: '1997-01-01',
        is_active: true,
        is_board_member: true,
        profile_image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop',
        bio: 'Visionary leader and proprietor of Success Foundation Montessori School.',
        qualifications: [
          'M.Ed. Educational Leadership - Ahmadu Bello University',
          'B.Ed. Business Administration - University of Abuja'
        ],
        created_at: new Date().toISOString()
      },
      {
        id: 'proprietress-1',
        email: 'amina.shehu@sfms.edu.ng',
        full_name: 'Mrs. Mohammed Amina Shehu',
        position: 'Proprietress',
        sub_position: 'Head of Administration and Academics',
        phone: '+234-803-100-0002',
        department: 'Board of Directors',
        hire_date: '1997-01-01',
        is_active: true,
        is_board_member: true,
        profile_image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop',
        bio: 'Distinguished proprietress and head of administration and academics.',
        qualifications: [
          'M.Ed. Educational Administration - University of Jos',
          'B.Ed. Early Childhood Education - Ahmadu Bello University'
        ],
        created_at: new Date().toISOString()
      }
    ];
    
    setStaffMembers(sampleStaff);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-school-gray-50 to-school-cream flex items-center justify-center">
        <div className="text-center">
          <div className="logo-container flex items-center justify-center mb-6">
            <img 
              src="/LOGO copy copy.png" 
              alt="Success Foundation Montessori School Logo" 
              className="h-16 w-16 object-contain animate-logo-entrance mr-3"
            />
            <div className="animate-school-name-fade">
              <span className="text-xl font-serif font-bold text-school-navy">SUCCESS FOUNDATION</span>
              <div className="text-sm font-semibold text-school-blue">MONTESSORI SCHOOL</div>
            </div>
          </div>
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-school-navy mx-auto mb-4"></div>
          <p className="text-school-gray-600">Loading our dedicated staff...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-school-gray-50 to-school-cream">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-school-navy to-school-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="logo-container flex items-center justify-center mb-8 animate-slide-up">
              <img 
                src="/LOGO copy copy.png" 
                alt="Success Foundation Montessori School Logo" 
                className="h-20 w-20 object-contain animate-logo-entrance animate-logo-continuous mr-4"
              />
              <div className="animate-school-name-fade">
                <span className="text-3xl font-serif font-bold text-white">SUCCESS FOUNDATION</span>
                <div className="text-xl font-semibold text-school-gold">MONTESSORI SCHOOL</div>
              </div>
            </div>
            <h1 className="text-5xl font-serif font-bold mb-6 animate-slide-up">
              Our Dedicated Staff
            </h1>
            <p className="text-xl text-school-cream max-w-3xl mx-auto animate-fade-in">
              Meet our exceptional team of educators who are committed to nurturing 
              competent and incorruptible leaders through excellence in education.
            </p>
          </div>
        </div>
      </section>

      {/* Staff Members Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Board Members Section - Always Show */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-school-navy mb-4">
              Our Dedicated Leadership
            </h2>
            <p className="text-xl text-school-gray-600 max-w-3xl mx-auto">
              Meet our proprietor and proprietress who lead Success Foundation Montessori School with dedication and vision
            </p>
            <div className="w-24 h-1 bg-school-gold mx-auto mt-6"></div>
          </div>

          {/* Proprietor and Proprietress - Always Display */}
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto mb-20">
            {/* Proprietor */}
            <div className="bg-gradient-to-br from-school-navy to-school-blue text-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-500 hover:scale-105 animate-slide-up hover-lift">
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop"
                  alt="Mr. Hassan Al-Faki Mohammed"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-school-navy/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-3xl font-serif font-bold mb-2">Mr. Hassan Al-Faki Mohammed</h3>
                  <p className="text-school-gold font-semibold text-xl">Proprietor</p>
                  <p className="text-school-cream text-lg">Head of Operations</p>
                </div>
              </div>

              <div className="p-8">
                <p className="text-school-cream mb-8 leading-relaxed text-base">
                  Visionary leader and proprietor of Success Foundation Montessori School. Mr. Hassan Al-Faki Mohammed oversees all operational aspects of the institution, ensuring the highest standards of educational excellence and administrative efficiency. His leadership has been instrumental in maintaining the school's reputation for producing competent and incorruptible leaders.
                </p>

                <div className="mb-6">
                  <h4 className="text-base font-semibold text-school-gold mb-4 flex items-center">
                    <Award className="w-5 h-5 mr-2" />
                    Qualifications
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-start text-school-cream text-sm">
                      <div className="w-2 h-2 bg-school-gold rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      M.Ed. Educational Leadership - Ahmadu Bello University
                    </li>
                    <li className="flex items-start text-school-cream text-sm">
                      <div className="w-2 h-2 bg-school-gold rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      B.Sc. Business Administration - University of Abuja
                    </li>
                    <li className="flex items-start text-school-cream text-sm">
                      <div className="w-2 h-2 bg-school-gold rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      Educational Management Certificate - Cambridge University
                    </li>
                    <li className="flex items-start text-school-cream text-sm">
                      <div className="w-2 h-2 bg-school-gold rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      School Operations Management Diploma
                    </li>
                  </ul>
                </div>

                <div className="border-t border-school-blue pt-6">
                  <div className="flex items-center justify-between text-sm text-school-cream">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      Since 1997
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 mr-2" />
                      <span className="hover:text-school-gold transition-colors cursor-pointer">
                        Contact
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Proprietress */}
            <div className="bg-gradient-to-br from-school-navy to-school-blue text-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-500 hover:scale-105 animate-slide-up hover-lift">
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop"
                  alt="Mrs. Mohammed Amina Shehu"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-school-navy/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-3xl font-serif font-bold mb-2">Mrs. Mohammed Amina Shehu</h3>
                  <p className="text-school-gold font-semibold text-xl">Proprietress</p>
                  <p className="text-school-cream text-lg">Head of Administration and Academics</p>
                </div>
              </div>

              <div className="p-8">
                <p className="text-school-cream mb-8 leading-relaxed text-base">
                  Distinguished proprietress and head of administration and academics at Success Foundation Montessori School. Mrs. Mohammed Amina Shehu oversees all academic programs and administrative functions, ensuring the delivery of quality Montessori education. Her expertise in educational administration has been pivotal in the school's academic excellence.
                </p>

                <div className="mb-6">
                  <h4 className="text-base font-semibold text-school-gold mb-4 flex items-center">
                    <Award className="w-5 h-5 mr-2" />
                    Qualifications
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-start text-school-cream text-sm">
                      <div className="w-2 h-2 bg-school-gold rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      M.Ed. Educational Administration - University of Jos
                    </li>
                    <li className="flex items-start text-school-cream text-sm">
                      <div className="w-2 h-2 bg-school-gold rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      B.Ed. Early Childhood Education - Ahmadu Bello University
                    </li>
                    <li className="flex items-start text-school-cream text-sm">
                      <div className="w-2 h-2 bg-school-gold rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      Montessori Teaching Diploma - International Montessori Institute
                    </li>
                    <li className="flex items-start text-school-cream text-sm">
                      <div className="w-2 h-2 bg-school-gold rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      Academic Leadership Certificate - Oxford University
                    </li>
                  </ul>
                </div>

                <div className="border-t border-school-blue pt-6">
                  <div className="flex items-center justify-between text-sm text-school-cream">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      Since 1997
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 mr-2" />
                      <span className="hover:text-school-gold transition-colors cursor-pointer">
                        Contact
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Staff Portal Section */}
          <div>
            <h3 className="text-3xl font-serif font-bold text-school-navy mb-12 text-center">
              Staff Portal
            </h3>
            <div className="text-center mb-8">
              <p className="text-lg text-school-gray-600 max-w-3xl mx-auto">
                Our dedicated teaching staff members can access their portal for professional development, 
                class management, and administrative tasks.
              </p>
            </div>
            
            {/* Display other staff if available */}
            {staffMembers.filter(staff => !staff.is_board_member).length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {staffMembers.filter(staff => !staff.is_board_member).map((staff, index) => (
                  <div
                    key={staff.id}
                    className={`bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-105 animate-slide-up hover-lift`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="relative">
                      <img
                        src={staff.profile_image || `https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop`}
                        alt={staff.full_name}
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-school-navy/60 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 text-white">
                        <h3 className="text-xl font-serif font-bold mb-1">{staff.full_name}</h3>
                        <p className="text-school-gold font-semibold">{staff.position}</p>
                        <p className="text-school-cream text-sm">{staff.department}</p>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="text-school-gray-600 mb-4 leading-relaxed text-sm">
                        {staff.bio}
                      </p>

                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-school-navy mb-2 flex items-center">
                          <Award className="w-4 h-4 mr-2 text-school-gold" />
                          Qualifications
                        </h4>
                        <ul className="space-y-1">
                          {staff.qualifications.slice(0, 2).map((qual, idx) => (
                            <li key={idx} className="flex items-start text-school-gray-600 text-xs">
                              <div className="w-1.5 h-1.5 bg-school-gold rounded-full mr-2 mt-1.5 flex-shrink-0"></div>
                              {qual}
                            </li>
                          ))}
                          {staff.qualifications.length > 2 && (
                            <li className="text-school-blue text-xs font-medium">
                              +{staff.qualifications.length - 2} more qualifications
                            </li>
                          )}
                        </ul>
                      </div>

                      <div className="border-t border-school-gray-200 pt-4">
                        <div className="flex items-center justify-between text-xs text-school-gray-500">
                          <div className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            Since {new Date(staff.hire_date).getFullYear()}
                          </div>
                          <div className="flex items-center">
                            <Phone className="w-3 h-3 mr-1" />
                            <span className="hover:text-school-blue transition-colors cursor-pointer">
                              Contact
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Users className="h-16 w-16 text-school-gray-400 mx-auto mb-4" />
                <p className="text-school-gray-500 text-lg">Teaching staff profiles will be displayed here.</p>
                <p className="text-school-gray-400 text-sm">Staff profiles are managed by the administration.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Staff Login Information */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-school-navy to-school-blue rounded-2xl p-8 text-white">
            <User className="w-16 h-16 text-school-gold mx-auto mb-6" />
            <h3 className="text-2xl font-serif font-bold mb-4">
              Staff Portal Access
            </h3>
            <p className="text-school-cream mb-6 leading-relaxed">
              Staff members can access their personal portal using the credentials provided by the administration. 
              If you're a staff member and need assistance with your account, please contact the admin office.
            </p>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-school-gold mb-3">For New Staff:</h4>
                <ul className="space-y-2 text-school-cream text-sm">
                  <li>• Profile created by administration</li>
                  <li>• Login credentials provided on hire</li>
                  <li>• Password can be changed after first login</li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-school-gold mb-3">Need Help?</h4>
                <ul className="space-y-2 text-school-cream text-sm">
                  <li>• Forgot password? Contact admin</li>
                  <li>• Account issues? Visit admin office</li>
                  <li>• Profile updates handled by admin</li>
                </ul>
              </div>
            </div>
            <div className="mt-6">
              <a
                href="/staff-login"
                className="bg-school-gold hover:bg-school-gold/90 text-school-navy font-bold py-3 px-8 rounded-lg transition-all duration-300 hover:scale-105 inline-block"
              >
                Access Staff Portal
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}