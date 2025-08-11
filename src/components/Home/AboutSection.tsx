import React from 'react';
import { BookOpen, Users, Award, TrendingUp, Star, GraduationCap, Target, Eye } from 'lucide-react';

export function AboutSection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-school-gray-50 to-school-cream">
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="logo-container flex items-center justify-center mb-6">
              <img 
                src="/LOGO copy copy.png" 
                alt="Success Foundation Montessori School Logo" 
                className="h-16 w-16 object-contain animate-logo-entrance animate-logo-continuous mr-4"
              />
              <div className="animate-school-name-fade">
                <span className="text-2xl font-serif font-bold text-school-navy">SUCCESS FOUNDATION</span>
                <div className="text-lg font-semibold text-school-blue">MONTESSORI SCHOOL</div>
              </div>
            </div>
            <h2 className="text-4xl font-bold text-school-blue mb-4">About Our Institution</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Building Competent and Incorruptible Leaders for over 28 years
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-school-blue to-blue-700 text-white p-8 rounded-xl">
              <Target className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-blue-100">
                To provide quality Montessori education that develops the whole child - intellectually, 
                socially, emotionally, and physically - while instilling strong moral values and leadership qualities.
              </p>
            </div>
            <div className="bg-gradient-to-br from-school-gold to-yellow-500 text-white p-8 rounded-xl">
              <Eye className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-yellow-100">
                To be the leading educational institution in Nigeria, recognized for producing competent, 
                incorruptible leaders who contribute positively to society and the global community.
              </p>
            </div>
          </div>

          {/* Academic Structure */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center text-school-blue mb-12">Complete Academic Structure</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Early Years */}
              <div className="bg-white border-2 border-school-blue rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Star className="w-8 h-8 text-school-blue" />
                </div>
                <h4 className="text-xl font-bold text-school-blue mb-3 text-center">Early Years</h4>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    KG1 (Kindergarten 1)
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    KG2 (Kindergarten 2)
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    Nursery 1
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    Nursery 2
                  </li>
                </ul>
              </div>

              {/* Primary School */}
              <div className="bg-white border-2 border-school-blue rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <BookOpen className="w-8 h-8 text-school-gold" />
                </div>
                <h4 className="text-xl font-bold text-school-blue mb-3 text-center">Primary School</h4>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    Primary 1
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    Primary 2
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    Primary 3
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    Primary 4
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    Primary 5
                  </li>
                </ul>
              </div>

              {/* Junior Secondary */}
              <div className="bg-white border-2 border-school-blue rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <GraduationCap className="w-8 h-8 text-school-blue" />
                </div>
                <h4 className="text-xl font-bold text-school-blue mb-3 text-center">Junior Secondary</h4>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    JSS 1
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    JSS 2
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    JSS 3
                  </li>
                </ul>
              </div>

              {/* Senior Secondary */}
              <div className="bg-white border-2 border-school-blue rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Award className="w-8 h-8 text-school-gold" />
                </div>
                <h4 className="text-xl font-bold text-school-blue mb-3 text-center">Senior Secondary</h4>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    SS 1
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    SS 2
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-school-gold rounded-full mr-3"></div>
                    SS 3
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-gradient-to-r from-school-blue to-blue-700 text-white rounded-2xl p-8">
            <h3 className="text-3xl font-bold text-center mb-8">Our Achievements</h3>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-school-gold mb-2">28+</div>
                <p className="text-blue-100">Years of Excellence</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-school-gold mb-2">2000+</div>
                <p className="text-blue-100">Graduates</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-school-gold mb-2">98%</div>
                <p className="text-blue-100">Exam Success Rate</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-school-gold mb-2">50+</div>
                <p className="text-blue-100">Expert Teachers</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}