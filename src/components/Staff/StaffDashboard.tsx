import React, { useEffect, useState } from 'react';
import { Users, BookOpen, Calendar, FileText, Bell, Award, TrendingUp, Clock, Upload } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { ResultUpload } from '../Results/ResultUpload';

export function StaffDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    totalStudents: 1200,
    totalClasses: 15,
    upcomingEvents: 3,
    pendingTasks: 7
  });

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'upload', label: 'Upload Results', icon: Upload },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'classes', label: 'Classes', icon: BookOpen },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'reports', label: 'Reports', icon: FileText },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Staff Meeting',
      date: '2025-02-15',
      time: '10:00 AM',
      type: 'meeting',
      location: 'Conference Room A'
    },
    {
      id: 2,
      title: 'Parent-Teacher Conference',
      date: '2025-02-20',
      time: '2:00 PM',
      type: 'conference',
      location: 'Main Hall'
    },
    {
      id: 3,
      title: 'Academic Review',
      date: '2025-02-25',
      time: '9:00 AM',
      type: 'review',
      location: 'Principal Office'
    }
  ];

  const recentActivities = [
    { id: 1, action: 'Updated student grades for Mathematics', time: '2 hours ago', type: 'grade' },
    { id: 2, action: 'Scheduled parent meeting for John Doe', time: '4 hours ago', type: 'meeting' },
    { id: 3, action: 'Submitted weekly report', time: '1 day ago', type: 'report' },
    { id: 4, action: 'Attended staff development workshop', time: '2 days ago', type: 'training' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-school-gray-50 to-school-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="bg-gradient-to-r from-school-navy to-school-blue text-white rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-serif font-bold mb-2">Welcome Back!</h1>
                <p className="text-school-cream text-lg">Staff Dashboard - Success Foundation Montessori School</p>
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
        <div className="bg-white rounded-2xl shadow-xl mb-8 animate-fade-in">
          <div className="border-b border-school-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab, index) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center py-4 px-2 border-b-2 font-medium text-sm transition-all duration-300 hover-lift ${
                      activeTab === tab.id
                        ? 'border-school-gold text-school-navy'
                        : 'border-transparent text-school-gray-500 hover:text-school-navy hover:border-school-gray-300'
                    }`}
                    style={{ animationDelay: `${index * 0.1}s` }}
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
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { icon: Users, label: 'Total Students', value: stats.totalStudents, color: 'text-school-blue', bg: 'bg-blue-100' },
                { icon: BookOpen, label: 'Active Classes', value: stats.totalClasses, color: 'text-school-gold', bg: 'bg-yellow-100' },
                { icon: Calendar, label: 'Upcoming Events', value: stats.upcomingEvents, color: 'text-green-600', bg: 'bg-green-100' },
                { icon: Bell, label: 'Pending Tasks', value: stats.pendingTasks, color: 'text-red-600', bg: 'bg-red-100' }
              ].map((stat, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl shadow-xl p-6 hover-lift animate-slide-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center">
                    <div className={`${stat.bg} p-3 rounded-xl mr-4`}>
                      <stat.icon className={`h-8 w-8 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-school-gray-500 text-sm font-medium">{stat.label}</p>
                      <p className="text-3xl font-bold text-school-navy">{stat.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Upcoming Events */}
              <div className="bg-white rounded-2xl shadow-xl p-6 animate-fade-in">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-serif font-bold text-school-navy">Upcoming Events</h3>
                  <Calendar className="h-6 w-6 text-school-gold" />
                </div>
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <div
                      key={event.id}
                      className={`p-4 border border-school-gray-200 rounded-xl hover:shadow-lg transition-all duration-300 hover-lift animate-slide-up`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-school-navy">{event.title}</h4>
                          <p className="text-school-gray-600 text-sm">{event.location}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-school-gold font-semibold">{event.time}</p>
                          <p className="text-school-gray-500 text-sm">
                            {new Date(event.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activities */}
              <div className="bg-white rounded-2xl shadow-xl p-6 animate-fade-in">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-serif font-bold text-school-navy">Recent Activities</h3>
                  <Clock className="h-6 w-6 text-school-gold" />
                </div>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div
                      key={activity.id}
                      className={`flex items-start space-x-3 p-3 rounded-xl hover:bg-school-gray-50 transition-all duration-300 animate-slide-up`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="bg-school-gold p-2 rounded-full">
                        <div className="w-2 h-2 bg-school-navy rounded-full"></div>
                      </div>
                      <div className="flex-1">
                        <p className="text-school-navy font-medium">{activity.action}</p>
                        <p className="text-school-gray-500 text-sm">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-r from-school-navy to-school-blue rounded-2xl p-8 text-white animate-fade-in">
              <h3 className="text-2xl font-serif font-bold mb-6">Quick Actions</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { icon: Users, title: 'Upload Results', desc: 'Upload student exam results for admin approval' },
                  { icon: BookOpen, title: 'View Students', desc: 'View assigned students and classes' },
                  { icon: FileText, title: 'Result History', desc: 'View previously uploaded results' }
                ].map((action, index) => (
                  <button
                    key={index}
                    className={`glass-effect p-6 rounded-xl hover:bg-white/20 transition-all duration-300 text-left hover-lift animate-slide-up`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                    onClick={() => {
                      if (index === 0) {
                        setActiveTab('upload');
                      } else if (index === 1) {
                        // Handle view students
                        alert('View Students feature - Staff can see their assigned students');
                      } else {
                        // Handle result history
                        alert('Result History feature - Staff can view their upload history');
                      }
                    }}
                  >
                    <action.icon className={`h-8 w-8 mb-3 ${index === 0 ? 'text-school-gold' : index === 1 ? 'text-school-blue' : 'text-orange-600'}`} />
                    <h4 className="font-bold text-lg mb-2">{action.title}</h4>
                    <p className="text-school-cream text-sm">{action.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'upload' && <ResultUpload />}

        {/* Other tab contents would go here */}
        {activeTab !== 'overview' && activeTab !== 'upload' && (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center animate-fade-in">
            <h3 className="text-2xl font-serif font-bold text-school-navy mb-4">
              {tabs.find(tab => tab.id === activeTab)?.label} Section
            </h3>
            <p className="text-school-gray-600">This section is under development.</p>
          </div>
        )}
      </div>
    </div>
  );
}