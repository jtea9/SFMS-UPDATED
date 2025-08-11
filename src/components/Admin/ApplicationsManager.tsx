import React, { useEffect, useState } from 'react';
import { Mail, Phone, FileText, Calendar } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { Application } from '../../types';

export function ApplicationsManager() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedType, setSelectedType] = useState<string>('all');

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    // Use sample applications for demo
    const sampleApplications: Application[] = [
      {
        id: '1',
        type: 'admission',
        full_name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+234-801-234-5678',
        address: '123 Main Street, Lagos',
        desired_class: 'SS 1',
        status: 'pending',
        created_at: new Date().toISOString()
      },
      {
        id: '2',
        type: 'waec',
        full_name: 'Mary Johnson',
        email: 'mary.johnson@example.com',
        phone: '+234-802-345-6789',
        address: '456 School Road, Abuja',
        status: 'approved',
        created_at: new Date().toISOString()
      }
    ];
    setApplications(sampleApplications);
  };

  const updateApplicationStatus = async (id: string, status: Application['status']) => {
    if (!isSupabaseConfigured || !supabase) {
      // Update local state for demo
      setApplications(prev => prev.map(app => 
        app.id === id ? { ...app, status } : app
      ));
      return;
    }

    try {
      const { error } = await supabase
        .from('applications')
        .update({ status })
        .eq('id', id);

      if (error) {
        console.error('Error updating application:', error);
      } else {
        fetchApplications();
      }
    } catch (error) {
      console.error('Error updating application:', error);
    }
  };

  const filteredApplications = applications.filter(app => 
    selectedType === 'all' || app.type === selectedType
  );

  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getTypeLabel = (type: Application['type']) => {
    switch (type) {
      case 'admission':
        return 'Admission';
      case 'waec':
        return 'WAEC Registration';
      case 'neco':
        return 'NECO Registration';
      default:
        return type;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header and Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-school-navy">Applications Management</h2>
          <p className="text-school-gray-600">Review and manage admission and exam applications</p>
        </div>
        
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="px-4 py-3 border border-school-gray-300 rounded-xl focus:ring-2 focus:ring-school-gold focus:border-transparent"
        >
          <option value="all">All Applications</option>
          <option value="admission">Admission</option>
          <option value="waec">WAEC</option>
          <option value="neco">NECO</option>
        </select>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications.map((application) => (
          <div key={application.id} className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="h-5 w-5 text-gray-500" />
                  <span className="font-semibold text-lg text-gray-900">
                    {application.full_name}
                  </span>
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {getTypeLabel(application.type)}
                  </span>
                </div>
                
                <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 mr-2" />
                    {application.email}
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2" />
                    {application.phone}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    {new Date(application.created_at).toLocaleDateString()}
                  </div>
                  {application.desired_class && (
                    <div className="text-sm">
                      <strong>Desired Class:</strong> {application.desired_class}
                    </div>
                  )}
                </div>

                <p className="text-gray-700 text-sm mb-4">
                  <strong>Address:</strong> {application.address}
                </p>

                {application.previous_school && (
                  <p className="text-gray-700 text-sm mb-4">
                    <strong>Previous School:</strong> {application.previous_school}
                  </p>
                )}
              </div>

              <div className="flex flex-col lg:items-end gap-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getStatusColor(application.status)}`}>
                  {application.status}
                </span>
                
                {application.status === 'pending' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateApplicationStatus(application.id, 'approved')}
                      className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => updateApplicationStatus(application.id, 'rejected')}
                      className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition-colors"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredApplications.length === 0 && (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No applications found.</p>
        </div>
      )}
    </div>
  );
}