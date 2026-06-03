"use client";

import { useState } from 'react';
import { ServiceSection } from './types';

interface ServicesSectionEditorProps {
  data: ServiceSection;
  onSave: (data: ServiceSection) => void;
}

export default function ServicesSectionEditor({ data, onSave }: ServicesSectionEditorProps) {
  // Ensure data has proper structure with fallbacks
  const [formData, setFormData] = useState<ServiceSection>({
    ...data,
    cta: data.cta || { href: '/services', text: 'Discover What We Do' },
    subtitle: data.subtitle || 'Sick of constant lawn hassles? Get total solutions for a lush, worry-free yard— all in one place. Select From Our Property Services Below.',
    title: data.title || 'Tailored Landscaping Solutions for Every Yard',
    services: data.services?.map(service => ({
      ...service,
      features: Array.isArray(service.features) ? service.features : [],
      link: service.link || ''
    })) || []
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave(formData);
    setSaving(false);
  };

  const handleServiceChange = (index: number, field: string, value: any) => {
    const updated = [...formData.services];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, services: updated });
  };

  const handleFeatureChange = (serviceIndex: number, featureIndex: number, value: string) => {
    const updated = [...formData.services];
    const features = [...(updated[serviceIndex].features || [])];
    features[featureIndex] = value;
    updated[serviceIndex] = {
      ...updated[serviceIndex],
      features
    };
    setFormData({ ...formData, services: updated });
  };

  const handleCTAMapChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      cta: {
        ...formData.cta,
        [field]: value
      }
    });
  };

  const addService = () => {
    setFormData({
      ...formData,
      services: [...formData.services, { 
        id: `service-${Date.now()}`,
        title: '', 
        description: '', 
        image: '', 
        link: '',
        features: [] 
      }]
    });
  };

  const removeService = (index: number) => {
    setFormData({
      ...formData,
      services: formData.services.filter((_, i) => i !== index)
    });
  };

  const addFeature = (serviceIndex: number) => {
    const updated = [...formData.services];
    const features = [...(updated[serviceIndex].features || [])];
    features.push('');
    updated[serviceIndex] = {
      ...updated[serviceIndex],
      features
    };
    setFormData({ ...formData, services: updated });
  };

  const removeFeature = (serviceIndex: number, featureIndex: number) => {
    const updated = [...formData.services];
    const features = [...(updated[serviceIndex].features || [])];
    features.splice(featureIndex, 1);
    updated[serviceIndex] = {
      ...updated[serviceIndex],
      features
    };
    setFormData({ ...formData, services: updated });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Services Section Editor</h2>
      
      {/* Section Header Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
          <input
            type="text"
            value={formData.title || ''}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Tailored Landscaping Solutions for Every Yard"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Subtitle</label>
          <textarea
            value={formData.subtitle || ''}
            onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Sick of constant lawn hassles? Get total solutions for a lush, worry-free yard— all in one place. Select From Our Property Services Below."
          />
        </div>
      </div>

      {/* Section CTA Map */}
      <div className="border rounded-lg p-4 bg-gray-50 mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Section CTA</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">CTA Text</label>
            <input
              type="text"
              value={formData.cta?.text || ''}
              onChange={(e) => handleCTAMapChange('text', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Discover What We Do"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">CTA Link</label>
            <input
              type="text"
              value={formData.cta?.href || ''}
              onChange={(e) => handleCTAMapChange('href', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="/services"
            />
          </div>
        </div>
      </div>

      {/* Services */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <label className="block text-sm font-medium text-gray-700">Services</label>
          <button
            type="button"
            onClick={addService}
            className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700"
          >
            Add Service
          </button>
        </div>
        
        <div className="space-y-6">
          {formData.services?.map((service, index) => (
            <div key={service.id} className="border rounded-lg p-4 bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-medium text-gray-700">Service {index + 1}</h4>
                <button
                  type="button"
                  onClick={() => removeService(index)}
                  className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-700"
                >
                  Remove
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">ID</label>
                  <input
                    type="text"
                    value={service.id || ''}
                    onChange={(e) => handleServiceChange(index, 'id', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="sprinkler-installation"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Title</label>
                  <input
                    type="text"
                    value={service.title || ''}
                    onChange={(e) => handleServiceChange(index, 'title', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Sprinkler Installation"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Image URL</label>
                  <input
                    type="text"
                    value={service.image || ''}
                    onChange={(e) => handleServiceChange(index, 'image', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="https://res.cloudinary.com/dfnjpfucl/image/upload/v1757501915/sprinkles_ygwubq.webp"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Link</label>
                  <input
                    type="text"
                    value={service.link || ''}
                    onChange={(e) => handleServiceChange(index, 'link', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="/services/sprinkler-installation-repair"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs text-gray-600 mb-1">Description</label>
                  <textarea
                    value={service.description || ''}
                    onChange={(e) => handleServiceChange(index, 'description', e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Smart watering — every time."
                  />
                </div>
              </div>

              {/* Features */}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-sm font-medium text-gray-700">Features</label>
                  <button
                    type="button"
                    onClick={() => addFeature(index)}
                    className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700"
                  >
                    Add Feature
                  </button>
                </div>
                <div className="space-y-2">
                  {(service.features || []).map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex gap-2 items-center">
                      <input
                        type="text"
                        value={feature}
                        onChange={(e) => handleFeatureChange(index, featureIndex, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
                        placeholder="New & replacement systems"
                      />
                      <button
                        type="button"
                        onClick={() => removeFeature(index, featureIndex)}
                        className="bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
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