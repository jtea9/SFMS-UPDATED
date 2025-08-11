import React from 'react';
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-school-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="space-y-6">
            <div className="logo-container flex items-center space-x-3">
              <img 
                src="/LOGO copy copy.png" 
                alt="Success Foundation Montessori School Logo" 
                className="h-12 w-12 object-contain animate-logo-entrance animate-logo-continuous"
              />
              <div className="animate-school-name-fade">
                <span className="text-xl font-serif font-bold text-white">SUCCESS FOUNDATION</span>
                <div className="text-sm font-semibold text-school-gold">MONTESSORI SCHOOL</div>
              </div>
            </div>
            <p className="text-school-gray-300 leading-relaxed">
              Building Competent and Incorruptible Leaders through excellence in education 
              and character development since 1997.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="bg-school-blue hover:bg-school-gold text-white hover:text-school-navy p-2 rounded-lg transition-all duration-300 hover:scale-110"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-serif font-bold mb-6 text-school-gold">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/' },
                { name: 'About Us', href: '/about' },
                { name: 'Our Staff', href: '/staff' },
                { name: 'Admissions', href: '/apply' },
                { name: 'Student Portal', href: '/student-login' }
              ].map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-school-gray-300 hover:text-school-gold transition-colors duration-300 hover:translate-x-2 inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Programs */}
          <div>
            <h3 className="text-xl font-serif font-bold mb-6 text-school-gold">Academic Programs</h3>
            <ul className="space-y-3 text-school-gray-300">
              <li>Early Years (KG1-KG2, Nursery)</li>
              <li>Primary Education (Primary 1-5)</li>
              <li>Junior Secondary (JSS 1-3)</li>
              <li>Senior Secondary (SS 1-3)</li>
              <li>WAEC Preparation</li>
              <li>NECO Preparation</li>
              <li>JAMB Preparation (Coming Soon)</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-serif font-bold mb-6 text-school-gold">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-school-gold mt-1 flex-shrink-0" />
                <div>
                  <p className="text-school-gray-300">
                    Bwari Area Council<br />
                    Abuja, FCT<br />
                    Nigeria
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-school-gold flex-shrink-0" />
                <a href="tel:+2348031234567" className="text-school-gray-300 hover:text-school-gold transition-colors">
                  +234-803-123-4567
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-school-gold flex-shrink-0" />
                <a href="mailto:info@sfms.edu.ng" className="text-school-gray-300 hover:text-school-gold transition-colors">
                  info@sfms.edu.ng
                </a>
              </div>
            </div>

            <div className="mt-6 p-4 bg-school-blue rounded-xl">
              <h4 className="font-semibold mb-2 text-school-gold">Office Hours</h4>
              <p className="text-sm text-school-gray-200">
                Monday - Friday: 8:00 AM - 5:00 PM<br />
                Saturday: 9:00 AM - 2:00 PM<br />
                Sunday: Closed
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-school-blue mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-school-gray-300 text-center md:text-left">
              &copy; 2025 Success Foundation Montessori School. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-school-gray-300 hover:text-school-gold transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-school-gray-300 hover:text-school-gold transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-school-gray-300 hover:text-school-gold transition-colors text-sm">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}