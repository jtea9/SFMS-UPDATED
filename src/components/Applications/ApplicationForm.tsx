import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { User, Mail, Phone, MapPin, School, GraduationCap } from 'lucide-react';
import type { Application } from '../../types';

export function ApplicationForm() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialType = searchParams.get('type') === 'exam' ? 'waec' : 'admission';

  const [applicationType, setApplicationType] = useState<Application['type']>(initialType);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    address: '',
    previous_school: '',
    desired_class: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const applicationData: Omit<Application, 'id' | 'created_at'> = {
      type: applicationType,
      ...formData,
      status: 'pending' as const
    };

    // Simulate form submission for demo
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
    
    setLoading(false);
  };

  const getApplicationTitle = () => {
    switch (applicationType) {
      case 'admission':
        return 'School Admission Application';
      case 'waec':
        return 'WAEC Examination Registration';
      case 'neco':
        return 'NECO Examination Registration';
      default:
        return 'Application Form';
    }
  };

  const getApplicationDescription = () => {
    switch (applicationType) {
      case 'admission':
        return 'Apply for admission to Excellence Academy. Fill out the form below and we\'ll review your application.';
      case 'waec':
        return 'Register for the West African Examinations Council (WAEC) examination through our school.';
      case 'neco':
        return 'Register for the National Examinations Council (NECO) examination through our school.';
      default:
        return '';
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Application Submitted!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for your application. We've received your information and will contact you soon.
          </p>
          <a
            href="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="logo-container flex items-center justify-center mb-6">
            <img 
              src="/LOGO copy copy.png" 
              alt="Success Foundation Montessori School Logo" 
              className="h-16 w-16 object-contain animate-logo-entrance animate-logo-continuous mr-3"
            />
            <div className="animate-school-name-fade">
              <span className="text-xl font-serif font-bold text-school-navy">SUCCESS FOUNDATION</span>
              <div className="text-sm font-semibold text-school-blue">MONTESSORI SCHOOL</div>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{getApplicationTitle()}</h1>
          <p className="text-gray-600">{getApplicationDescription()}</p>
        </div>

        {/* Application Type Selector */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Application Type</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setApplicationType('admission')}
              className={`p-4 border-2 rounded-lg transition-colors ${
                applicationType === 'admission'
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <School className="h-6 w-6 mx-auto mb-2" />
              <div className="font-medium">School Admission</div>
            </button>
            
            <button
              type="button"
              onClick={() => setApplicationType('waec')}
              className={`p-4 border-2 rounded-lg transition-colors ${
                applicationType === 'waec'
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <GraduationCap className="h-6 w-6 mx-auto mb-2" />
              <div className="font-medium">WAEC Registration</div>
            </button>
            
            <button
              type="button"
              onClick={() => setApplicationType('neco')}
              className={`p-4 border-2 rounded-lg transition-colors ${
                applicationType === 'neco'
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <GraduationCap className="h-6 w-6 mx-auto mb-2" />
              <div className="font-medium">NECO Registration</div>
            </button>
          </div>
        </div>

        {/* Application Form */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              {applicationType === 'admission' && (
                <div>
                  <label htmlFor="desiredClass" className="block text-sm font-medium text-gray-700 mb-2">
                    Desired Class *
                  </label>
                  <select
                    id="desiredClass"
                    required
                    value={formData.desired_class}
                    onChange={(e) => setFormData({ ...formData, desired_class: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select a class</option>
                    <option value="JSS 1">JSS 1</option>
                    <option value="JSS 2">JSS 2</option>
                    <option value="JSS 3">JSS 3</option>
                    <option value="KG 1">KG 1</option>
                    <option value="KG 2">KG 2</option>
                    <option value="Nursery 1">Nursery 1</option>
                    <option value="Nursery 2">Nursery 2</option>
                    <option value="Primary 1">Primary 1</option>
                    <option value="Primary 2">Primary 2</option>
                    <option value="Primary 3">Primary 3</option>
                    <option value="Primary 4">Primary 4</option>
                    <option value="Primary 5">Primary 5</option>
                    <option value="SS 1">SS 1</option>
                    <option value="SS 2">SS 2</option>
                    <option value="SS 3">SS 3</option>
                  </select>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                Home Address *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <textarea
                  id="address"
                  required
                  rows={3}
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your complete address"
                />
              </div>
            </div>

            {applicationType === 'admission' && (
              <div>
                <label htmlFor="previousSchool" className="block text-sm font-medium text-gray-700 mb-2">
                  Previous School
                </label>
                <div className="relative">
                  <School className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    id="previousSchool"
                    type="text"
                    value={formData.previous_school}
                    onChange={(e) => setFormData({ ...formData, previous_school: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your previous school name"
                  />
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => window.history.back()}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}