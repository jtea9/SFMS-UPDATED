import React, { useEffect, useState } from 'react';
import { Users, FileText, MessageSquare, TrendingUp, Upload, CheckCircle } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { ResultApproval } from '../Results/ResultApproval';
import { StudentsManager } from './StudentsManager';
import { StaffManager } from './StaffManager';
import { TestimonialsManager } from './TestimonialsManager';
import { ApplicationsManager } from './ApplicationsManager';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    students: 0,
    staff: 0,
    applications: 0,
    testimonials: 0,
    results: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    // Use sample stats for demo
    setStats({
      students: 8,
      staff: 6,
      applications: 4,
      testimonials: 5,
      results: 13
    });
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'results', label: 'Approve Results', icon: CheckCircle },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'staff', label: 'Staff', icon: Users },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
    { id: 'applications', label: 'Applications', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="bg-gradient-to-r from-school-navy to-school-blue text-white rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-serif font-bold mb-2">Admin Dashboard</h1>
                <p className="text-school-cream text-lg">Success Foundation Montessori School - Administrative Portal</p>
              </div>
              <div className="bg-school-gold p-4 rounded-full">
                <img 
                  src="/LOGO copy copy.png" 
                  alt="Success Foundation Montessori School Logo" 
                  className="h-12 w-12 object-contain animate-logo-entrance animate-logo-continuous"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-2" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Website Management Section */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-serif font-bold text-school-navy mb-6">Website Management</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border-2 border-dashed border-school-gray-300 rounded-xl p-8 text-center hover:border-school-gold transition-colors">
                  <Upload className="h-12 w-12 text-school-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-school-navy mb-2">Upload Homepage Images</h3>
                  <p className="text-school-gray-600 mb-4">Add images to the homepage slider</p>
                  <label className="bg-school-navy hover:bg-school-blue text-white px-6 py-3 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 inline-flex items-center font-semibold">
                    <Upload className="w-4 h-4 mr-2" />
                    Choose Images
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => {
                        const files = e.target.files;
                        if (files) {
                          console.log('Images selected:', files.length);
                          alert(`${files.length} images selected for upload!`);
                        }
                      }}
                    />
                  </label>
                </div>
                
                <div className="border-2 border-dashed border-school-gray-300 rounded-xl p-8 text-center hover:border-school-gold transition-colors">
                  <FileText className="h-12 w-12 text-school-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-school-navy mb-2">Manage Content</h3>
                  <p className="text-school-gray-600 mb-4">Update school information and announcements</p>
                  <button className="bg-school-gold hover:bg-school-gold/90 text-school-navy px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105 font-semibold">
                    Edit Content
                  </button>
                </div>
              </div>
            </div>

            {/* Image Upload Section */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Website Management</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Homepage Images</h3>
                  <p className="text-gray-600 mb-4">Add images to the homepage slider</p>
                  <label className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg cursor-pointer transition-colors inline-flex items-center">
                    <Upload className="w-4 h-4 mr-2" />
                    Choose Images
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => {
                        const files = e.target.files;
                        if (files) {
                          console.log('Images selected:', files.length);
                          // Handle image upload logic here
                        }
                      }}
                    />
                  </label>
                </div>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Manage Content</h3>
                  <p className="text-gray-600 mb-4">Update school information and announcements</p>
                  <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors">
                    Edit Content
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center">
                  <Users className="h-8 w-8 text-blue-600 mr-3" />
                  <div>
                    <p className="text-gray-500 text-sm">Total Students</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.students}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center">
                  <Users className="h-8 w-8 text-purple-600 mr-3" />
                  <div>
                    <p className="text-gray-500 text-sm">Staff Members</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.staff}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center">
                  <FileText className="h-8 w-8 text-green-600 mr-3" />
                  <div>
                    <p className="text-gray-500 text-sm">Applications</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.applications}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center">
                  <MessageSquare className="h-8 w-8 text-purple-600 mr-3" />
                  <div>
                    <p className="text-gray-500 text-sm">Testimonials</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.testimonials}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center">
                  <TrendingUp className="h-8 w-8 text-orange-600 mr-3" />
                  <div>
                    <p className="text-gray-500 text-sm">Total Results</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.results}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => setActiveTab('results')}
                  className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
                >
                  <CheckCircle className="h-6 w-6 text-green-600 mb-2" />
                  <h3 className="font-semibold text-gray-900">Approve Results</h3>
                  <p className="text-sm text-gray-600">Review and approve staff-uploaded results</p>
                </button>
                
                <button
                  onClick={() => setActiveTab('staff')}
                  className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
                >
                  <Users className="h-6 w-6 text-purple-600 mb-2" />
                  <h3 className="font-semibold text-gray-900">Manage Staff</h3>
                  <p className="text-sm text-gray-600">Add and manage staff profiles</p>
                </button>
                
                <button
                  onClick={() => setActiveTab('students')}
                  className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
                >
                  <Users className="h-6 w-6 text-blue-600 mb-2" />
                  <h3 className="font-semibold text-gray-900">Manage Students</h3>
                  <p className="text-sm text-gray-600">Add and manage student records</p>
                </button>
                
                <button
                  onClick={() => setActiveTab('testimonials')}
                  className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
                >
                  <MessageSquare className="h-6 w-6 text-purple-600 mb-2" />
                  <h3 className="font-semibold text-gray-900">Manage Testimonials</h3>
                  <p className="text-sm text-gray-600">Add and manage student testimonials</p>
                </button>
                
                <button
                  onClick={() => setActiveTab('applications')}
                  className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
                >
                  <FileText className="h-6 w-6 text-green-600 mb-2" />
                  <h3 className="font-semibold text-gray-900">View Applications</h3>
                  <p className="text-sm text-gray-600">Review admission and exam applications</p>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'results' && <ResultApproval />}
        {activeTab === 'students' && <StudentsManager />}
        {activeTab === 'staff' && <StaffManager />}
        {activeTab === 'testimonials' && <TestimonialsManager />}
        {activeTab === 'applications' && <ApplicationsManager />}
      </div>
    </div>
  );
}