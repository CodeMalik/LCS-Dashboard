"use client";

import { useState } from 'react';
import { TrustIndicatorsSection } from './types';

interface TrustIndicatorsSectionEditorProps {
  data: TrustIndicatorsSection;
  onSave: (data: TrustIndicatorsSection) => void;
}

export default function TrustIndicatorsSectionEditor({ data, onSave }: TrustIndicatorsSectionEditorProps) {
  const [formData, setFormData] = useState<TrustIndicatorsSection>(data);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave(formData);
    setSaving(false);
  };

  const handleIndicatorChange = (index: number, field: string, value: string) => {
    const updated = [...formData.indicators];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, indicators: updated });
  };

  const addIndicator = () => {
    setFormData({
      ...formData,
      indicators: [...formData.indicators, { id: Date.now().toString(), title: '', description: '' }]
    });
  };

  const removeIndicator = (index: number) => {
    setFormData({
      ...formData,
      indicators: formData.indicators.filter((_, i) => i !== index)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Trust Indicators Section Editor</h2>
      
      <div>
        <div className="flex justify-between items-center mb-4">
          <label className="block text-sm font-medium text-gray-700">Trust Indicators</label>
          <button
            type="button"
            onClick={addIndicator}
            className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700"
          >
            Add Indicator
          </button>
        </div>
        
        <div className="space-y-4">
          {formData.indicators.map((indicator, index) => (
            <div key={indicator.id} className="border rounded-lg p-4 bg-gray-50">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-medium text-gray-700">Trust Indicator {index + 1}</h4>
                <button
                  type="button"
                  onClick={() => removeIndicator(index)}
                  className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-700"
                >
                  Remove
                </button>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Title</label>
                  <input
                    type="text"
                    value={indicator.title}
                    onChange={(e) => handleIndicatorChange(index, 'title', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Indicator title"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Description</label>
                  <textarea
                    value={indicator.description}
                    onChange={(e) => handleIndicatorChange(index, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Indicator description"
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