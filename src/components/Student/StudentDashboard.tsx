import React, { useEffect, useState } from 'react';
import { BookOpen, DollarSign, FileText, User, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { StudentResults } from '../Results/StudentResults';

export function StudentDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'results', label: 'My Results', icon: BookOpen },
  ];

  const stats = {
    totalSubjects: 3,
    averageScore: 85,
    balance: 50000,
    approvedResults: 2
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-school-gray-50 to-school-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="bg-gradient-to-r from-school-navy to-school-blue text-white rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-serif font-bold mb-2">Welcome, {user?.user_metadata?.full_name || 'Demo Student'}!</h1>
                <p className="text-school-cream text-lg">Registration: {user?.user_metadata?.registration_number || 'SFMS2024001'} | Class: SS 3</p>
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
        {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-xl p-6 hover-lift animate-slide-up">
            <div className="flex items-center">
              <User className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <p className="text-gray-500 text-sm">Class Level</p>
                <p className="text-2xl font-bold text-gray-900">SS 3</p>
              </div>
            </div>
          </div>
          
            <div className="bg-white rounded-xl shadow-xl p-6 hover-lift animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-green-600 mr-3" />
              <div>
                <p className="text-gray-500 text-sm">Account Balance</p>
                <p className="text-2xl font-bold text-gray-900">₦{stats.balance.toLocaleString()}</p>
              </div>
            </div>
          </div>
          
            <div className="bg-white rounded-xl shadow-xl p-6 hover-lift animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-purple-600 mr-3" />
              <div>
                <p className="text-gray-500 text-sm">Approved Results</p>
                <p className="text-2xl font-bold text-gray-900">{stats.approvedResults}</p>
              </div>
            </div>
          </div>
          
            <div className="bg-white rounded-xl shadow-xl p-6 hover-lift animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-orange-600 mr-3" />
              <div>
                <p className="text-gray-500 text-sm">Average Grade</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.averageScore}%
                </p>
              </div>
            </div>
          </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-r from-school-navy to-school-blue rounded-2xl p-8 text-white animate-fade-in">
            <h3 className="text-2xl font-serif font-bold mb-6">Quick Actions</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <button
                onClick={() => setActiveTab('results')}
                className="glass-effect p-6 rounded-xl hover:bg-white/20 transition-all duration-300 text-left hover-lift"
              >
                <BookOpen className="h-8 w-8 text-school-gold mb-3" />
                <h4 className="font-bold text-lg mb-2">View My Results</h4>
                <p className="text-school-cream text-sm">Check your approved academic results</p>
              </button>
              
              <button
                onClick={() => alert('Fee Payment: Contact admin office for fee payment details')}
                className="glass-effect p-6 rounded-xl hover:bg-white/20 transition-all duration-300 text-left hover-lift"
              >
                <DollarSign className="h-8 w-8 text-school-gold mb-3" />
                <h4 className="font-bold text-lg mb-2">Pay Fees</h4>
                <p className="text-school-cream text-sm">Make fee payments and check balance</p>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'results' && <StudentResults />}
      </div>
    </div>
  );
}