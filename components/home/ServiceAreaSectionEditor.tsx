"use client";

import { useState } from 'react';
import { ServiceAreaSection, ServiceAreaItem } from './types';

interface ServiceAreaSectionEditorProps {
  data: ServiceAreaSection;
  onSave: (data: ServiceAreaSection) => void;
}

export default function ServiceAreaSectionEditor({ data, onSave }: ServiceAreaSectionEditorProps) {
  // Ensure data has proper structure with fallbacks
  const [formData, setFormData] = useState<ServiceAreaSection>({
    ...data,
    serviceAreas: data.serviceAreas || {}
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave(formData);
    setSaving(false);
  };

  const handleServiceAreaChange = (areaId: string, field: keyof ServiceAreaItem, value: string) => {
    setFormData({
      ...formData,
      serviceAreas: {
        ...formData.serviceAreas,
        [areaId]: {
          ...formData.serviceAreas[areaId],
          [field]: value
        }
      }
    });
  };

  const addServiceArea = () => {
    const newId = Date.now().toString();
    setFormData({
      ...formData,
      serviceAreas: {
        ...formData.serviceAreas,
        [newId]: { id: newId, name: '' }
      }
    });
  };

  const removeServiceArea = (areaId: string) => {
    const updatedServiceAreas = { ...formData.serviceAreas };
    delete updatedServiceAreas[areaId];
    setFormData({
      ...formData,
      serviceAreas: updatedServiceAreas
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Service Area Section Editor</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
          <input
            type="text"
            value={formData.title || ''}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Tagline</label>
          <input
            type="text"
            value={formData.tagline || ''}
            onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea
            value={formData.description || ''}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">CTA Text</label>
          <input
            type="text"
            value={formData.ctaText || ''}
            onChange={(e) => setFormData({ ...formData, ctaText: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <label className="block text-sm font-medium text-gray-700">Service Areas</label>
          <button
            type="button"
            onClick={addServiceArea}
            className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700"
          >
            Add Area
          </button>
        </div>
        
        <div className="space-y-4">
          {Object.values(formData.serviceAreas || {}).map((area) => (
            <div key={area.id} className="border rounded-lg p-4 bg-gray-50">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-medium text-gray-700">Service Area {area.id}</h4>
                <button
                  type="button"
                  onClick={() => removeServiceArea(area.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-700"
                >
                  Remove
                </button>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Area Name</label>
                <input
                  type="text"
                  value={area.name || ''}
                  onChange={(e) => handleServiceAreaChange(area.id, 'name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="Enter service area name"
                />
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