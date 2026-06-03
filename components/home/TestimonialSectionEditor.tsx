"use client";

import { useState } from 'react';
import { TestimonialSection } from './types';

interface TestimonialSectionEditorProps {
  data: TestimonialSection;
  onSave: (data: TestimonialSection) => void;
}

export default function TestimonialSectionEditor({ data, onSave }: TestimonialSectionEditorProps) {
  const [formData, setFormData] = useState<TestimonialSection>(data);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave(formData);
    setSaving(false);
  };

  const handleTestimonialChange = (index: number, field: string, value: any) => {
    const updated = [...formData.testimonials];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, testimonials: updated });
  };

  const addTestimonial = () => {
    setFormData({
      ...formData,
      testimonials: [...formData.testimonials, { 
        id: Date.now().toString(), 
        name: '', 
        date: '', 
        rating: 5, 
        text: '', 
        verified: false 
      }]
    });
  };

  const removeTestimonial = (index: number) => {
    setFormData({
      ...formData,
      testimonials: formData.testimonials.filter((_, i) => i !== index)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Testimonials Section Editor</h2>
      
      <div>
        <div className="flex justify-between items-center mb-4">
          <label className="block text-sm font-medium text-gray-700">Testimonials</label>
          <button
            type="button"
            onClick={addTestimonial}
            className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700"
          >
            Add Testimonial
          </button>
        </div>
        
        <div className="space-y-6">
          {formData.testimonials.map((testimonial, index) => (
            <div key={testimonial.id} className="border rounded-lg p-4 bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-medium text-gray-700">Testimonial {index + 1}</h4>
                <button
                  type="button"
                  onClick={() => removeTestimonial(index)}
                  className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-700"
                >
                  Remove
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Name</label>
                  <input
                    type="text"
                    value={testimonial.name}
                    onChange={(e) => handleTestimonialChange(index, 'name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Date</label>
                  <input
                    type="text"
                    value={testimonial.date}
                    onChange={(e) => handleTestimonialChange(index, 'date', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Rating (1-5)</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={testimonial.rating}
                    onChange={(e) => handleTestimonialChange(index, 'rating', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={testimonial.verified}
                    onChange={(e) => handleTestimonialChange(index, 'verified', e.target.checked)}
                    className="mr-2"
                  />
                  <label className="text-xs text-gray-600">Verified</label>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs text-gray-600 mb-1">Testimonial Text</label>
                  <textarea
                    value={testimonial.text}
                    onChange={(e) => handleTestimonialChange(index, 'text', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end pt-6 border-t">
        <button
          type="submit"
          disabled={saving}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}