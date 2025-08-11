import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, BookOpen, Users, TrendingUp, Star, GraduationCap, Target, Eye, Clock, MapPin, Phone, Mail } from 'lucide-react';
import type { Testimonial } from '../../types';
import { ImageSlider } from './ImageSlider';

export function HomePage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    // Use sample testimonials for demo
    setTestimonials([
      {
        id: '1',
        student_name: 'Adebayo Johnson',
        message: 'Success Foundation Montessori School has been instrumental in shaping my academic journey. The teachers are dedicated and the learning environment is exceptional.',
        is_active: true,
        created_at: new Date().toISOString()
      },
      {
        id: '2',
        student_name: 'Fatima Abdullahi',
        message: 'The Montessori approach at SFMS has helped me develop critical thinking skills and independence. The school truly lives up to its motto.',
        is_active: true,
        created_at: new Date().toISOString()
      },
      {
        id: '3',
        student_name: 'Chinedu Okafor',
        message: 'I love the way our teachers make learning fun and interactive. The school facilities are modern and the academic support is outstanding.',
        is_active: true,
        created_at: new Date().toISOString()
      }
    ]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-school-gray-50 to-school-cream">
      {/* Hero Section with Image Slider */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-slide-up">
            <div className="logo-container flex items-center justify-center mb-8">
              <img 
                src="/LOGO copy copy.png" 
                alt="Success Foundation Montessori School Logo" 
                className="h-24 w-24 object-contain animate-logo-entrance animate-logo-continuous mr-4"
              />
              <div className="animate-school-name-fade">
                <h1 className="text-6xl md:text-7xl font-serif font-bold text-school-navy mb-2">
                  SUCCESS FOUNDATION
                </h1>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-school-blue">
                  MONTESSORI SCHOOL
                </h2>
              </div>
            </div>
            <p className="text-2xl text-school-gray-600 mb-8 max-w-4xl mx-auto font-light">
              Building Competent and Incorruptible Leaders Through Excellence in Education
            </p>
            <div className="w-32 h-1 bg-school-gold mx-auto mb-12"></div>
          </div>

          {/* Image Slider */}
          <div className="mb-16 animate-fade-in hover-lift">
            <ImageSlider />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up">
            <Link
              to="/apply"
              className="bg-school-gold hover:bg-school-gold/90 text-school-navy px-10 py-4 rounded-xl text-lg font-bold transition-all duration-300 hover:scale-105 hover:shadow-xl btn-animate hover-lift"
            >
              Apply for Admission
            </Link>
            <Link
              to="/student-login"
              className="bg-transparent border-3 border-school-navy text-school-navy hover:bg-school-navy hover:text-white px-10 py-4 rounded-xl text-lg font-bold transition-all duration-300 hover:scale-105 btn-animate hover-lift"
            >
              Student Portal
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, number: '1,200+', label: 'Students Enrolled', color: 'text-school-blue' },
              { icon: Award, number: '98%', label: 'WAEC Success Rate', color: 'text-school-gold' },
              { icon: BookOpen, number: '50+', label: 'Qualified Teachers', color: 'text-school-navy' },
              { icon: TrendingUp, number: '28', label: 'Years of Excellence', color: 'text-school-blue' }
            ].map((stat, index) => (
              <div key={index} className={`text-center animate-slide-up`} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="bg-school-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                  <stat.icon className={`h-10 w-10 ${stat.color}`} />
                </div>
                <div className="text-4xl font-bold text-school-navy mb-2 gradient-text">{stat.number}</div>
                <div className="text-school-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Programs */}
      <section className="py-20 bg-gradient-to-r from-school-navy to-school-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold mb-6">Academic Excellence</h2>
            <p className="text-xl text-school-cream max-w-3xl mx-auto">
              Comprehensive educational programs from Early Years to Senior Secondary
            </p>
            <div className="w-24 h-1 bg-school-gold mx-auto mt-6"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Early Years', levels: ['KG1', 'KG2', 'Nursery 1', 'Nursery 2'], icon: Star, gradient: 'from-school-gold to-yellow-500' },
              { title: 'Primary School', levels: ['Primary 1-5'], icon: BookOpen, gradient: 'from-school-blue to-blue-500' },
              { title: 'Junior Secondary', levels: ['JSS 1-3'], icon: GraduationCap, gradient: 'from-purple-500 to-purple-600' },
              { title: 'Senior Secondary', levels: ['SS 1-3'], icon: Award, gradient: 'from-green-500 to-green-600' }
            ].map((program, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${program.gradient} p-8 rounded-2xl hover:scale-105 transition-all duration-500 animate-slide-up hover-lift glass-effect`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <program.icon className="w-12 h-12 text-white mb-4" />
                <h3 className="text-2xl font-bold mb-4">{program.title}</h3>
                <ul className="space-y-2">
                  {program.levels.map((level, idx) => (
                    <li key={idx} className="flex items-center text-white/90">
                      <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                      {level}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* National Examinations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold text-school-navy mb-6">National Examinations</h2>
            <p className="text-xl text-school-gray-600 max-w-3xl mx-auto">
              Exceptional preparation for all major Nigerian examinations
            </p>
            <div className="w-24 h-1 bg-school-gold mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'WAEC', fullName: 'West African Examinations Council', rate: '98%', status: 'active' },
              { name: 'NECO', fullName: 'National Examinations Council', rate: '96%', status: 'active' },
              { name: 'JAMB', fullName: 'Joint Admissions and Matriculation Board', rate: 'Coming Soon', status: 'coming' }
            ].map((exam, index) => (
              <div
                key={index}
                className={`relative bg-gradient-to-br from-school-navy to-school-blue text-white p-8 rounded-2xl hover:scale-105 transition-all duration-500 animate-slide-up overflow-hidden hover-lift glass-effect`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {exam.status === 'coming' && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-school-gold text-school-navy px-3 py-1 rounded-full text-sm font-bold">
                      Coming Soon
                    </span>
                  </div>
                )}
                <div className="text-center">
                  <h3 className="text-3xl font-bold mb-2">{exam.name}</h3>
                  <p className="text-school-cream mb-6">{exam.fullName}</p>
                  <div className="text-5xl font-bold text-school-gold mb-4 animate-pulse-slow">{exam.rate}</div>
                  {exam.status === 'active' && <p className="text-school-cream">Success Rate</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-20 bg-school-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-serif font-bold text-school-navy mb-6">Student Success Stories</h2>
              <p className="text-xl text-school-gray-600">
                Hear from our successful graduates and current students
              </p>
              <div className="w-24 h-1 bg-school-gold mx-auto mt-6"></div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-500 hover:scale-105 animate-slide-up hover-lift glass-effect`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-school-gold fill-current" />
                    ))}
                  </div>
                  <p className="text-school-gray-600 mb-6 italic text-lg">"{testimonial.message}"</p>
                  <div className="flex items-center">
                    <div className="bg-school-navy w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <span className="text-school-gold font-bold text-lg">
                        {testimonial.student_name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-bold text-school-navy text-lg">
                        {testimonial.student_name}
                      </div>
                      <div className="text-school-gray-500">Graduate</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-r from-school-navy to-school-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold mb-6">Visit Our Campus</h2>
            <p className="text-xl text-school-cream max-w-3xl mx-auto">
              Experience our world-class facilities in the heart of Abuja
            </p>
            <div className="w-24 h-1 bg-school-gold mx-auto mt-6"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              {[
                { icon: MapPin, title: 'Address', content: 'Bwari Area Council, Abuja, FCT, Nigeria' },
                { icon: Phone, title: 'Phone', content: '+234-803-123-4567' },
                { icon: Mail, title: 'Email', content: 'info@sfms.edu.ng' },
                { icon: Clock, title: 'Office Hours', content: 'Monday - Friday: 8:00 AM - 5:00 PM' }
              ].map((contact, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-school-gold p-3 rounded-lg">
                    <contact.icon className="h-6 w-6 text-school-navy" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{contact.title}</h4>
                    <p className="text-school-cream">{contact.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Quick Contact</h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-school-gold"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-school-gold"
                />
                <textarea
                  rows={4}
                  placeholder="Your Message"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-school-gold"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-school-gold hover:bg-school-gold/90 text-school-navy font-bold py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 btn-animate hover-lift"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}