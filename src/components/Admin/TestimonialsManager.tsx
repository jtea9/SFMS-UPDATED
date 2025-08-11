import React, { useEffect, useState } from 'react';
import { Plus, Eye, EyeOff } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { Testimonial } from '../../types';

export function TestimonialsManager() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [showAddTestimonial, setShowAddTestimonial] = useState(false);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    // Use sample testimonials for demo
    const sampleTestimonials: Testimonial[] = [
      {
        id: '1',
        student_name: 'Adebayo Johnson',
        message: 'Success Foundation Montessori School has been instrumental in shaping my academic journey.',
        is_active: true,
        created_at: new Date().toISOString()
      },
      {
        id: '2',
        student_name: 'Fatima Abdullahi',
        message: 'The Montessori approach at SFMS has helped me develop critical thinking skills.',
        is_active: true,
        created_at: new Date().toISOString()
      }
    ];
    setTestimonials(sampleTestimonials);
  };

  const toggleTestimonialStatus = async (id: string, isActive: boolean) => {
    if (!isSupabaseConfigured || !supabase) {
      // Update local state for demo
      setTestimonials(prev => prev.map(t => 
        t.id === id ? { ...t, is_active: !isActive } : t
      ));
      return;
    }

    try {
      const { error } = await supabase
        .from('testimonials')
        .update({ is_active: !isActive })
        .eq('id', id);

      if (error) {
        console.error('Error updating testimonial:', error);
      } else {
        fetchTestimonials();
      }
    } catch (error) {
      console.error('Error updating testimonial:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-school-navy">Testimonials Management</h2>
          <p className="text-school-gray-600">Manage student testimonials and success stories</p>
        </div>
        <button
          onClick={() => setShowAddTestimonial(true)}
          className="bg-school-navy hover:bg-school-blue text-white px-6 py-3 rounded-xl hover:scale-105 transition-all duration-300 flex items-center font-semibold"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Testimonial
        </button>
      </div>

      {/* Testimonials Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-semibold text-gray-900">{testimonial.student_name}</h3>
              <button
                onClick={() => toggleTestimonialStatus(testimonial.id, testimonial.is_active)}
                className={`p-2 rounded-full ${
                  testimonial.is_active 
                    ? 'bg-green-100 text-green-600' 
                    : 'bg-gray-100 text-gray-400'
                }`}
                title={testimonial.is_active ? 'Hide testimonial' : 'Show testimonial'}
              >
                {testimonial.is_active ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </button>
            </div>
            
            <p className="text-gray-600 text-sm mb-4 italic">"{testimonial.message}"</p>
            
            <div className="flex items-center justify-between text-sm">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                testimonial.is_active 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {testimonial.is_active ? 'Active' : 'Hidden'}
              </span>
              <span className="text-gray-500">
                {new Date(testimonial.created_at).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {testimonials.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No testimonials yet. Add some to showcase student success!</p>
        </div>
      )}

      {/* Add Testimonial Modal */}
      {showAddTestimonial && (
        <AddTestimonialModal
          onClose={() => setShowAddTestimonial(false)}
          onSuccess={() => {
            fetchTestimonials();
            setShowAddTestimonial(false);
          }}
        />
      )}
    </div>
  );
}

function AddTestimonialModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    student_name: '',
    message: '',
    is_active: true
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!isSupabaseConfigured || !supabase) {
      console.log('Testimonial added (demo mode):', formData);
      onSuccess();
      setLoading(false);
      return;
    }

    try {
      const { error } = await supabase
        .from('testimonials')
        .insert([formData]);

      if (error) {
        console.error('Error adding testimonial:', error);
        alert('Error adding testimonial');
      } else {
        onSuccess();
      }
    } catch (error) {
      console.error('Error adding testimonial:', error);
      alert('Error adding testimonial');
    }
    
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Add New Testimonial</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Student Name"
            required
            value={formData.student_name}
            onChange={(e) => setFormData({ ...formData, student_name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          
          <textarea
            placeholder="Testimonial message..."
            required
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={formData.is_active}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">Make testimonial visible on homepage</span>
          </label>
          
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Testimonial'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}