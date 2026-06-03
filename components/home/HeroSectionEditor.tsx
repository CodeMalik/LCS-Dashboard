"use client";

import { useState } from 'react';
import { HeroSection } from './types';

interface HeroSectionEditorProps {
  data: HeroSection;
  onSave: (data: HeroSection) => void;
}

export default function HeroSectionEditor({ data, onSave }: HeroSectionEditorProps) {
  const [formData, setFormData] = useState<HeroSection>(data);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave(formData);
    setSaving(false);
  };

  const handleTrustIndicatorChange = (index: number, field: string, value: string) => {
    const updated = [...formData.trustIndicators];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, trustIndicators: updated });
  };

  const addTrustIndicator = () => {
    setFormData({
      ...formData,
      trustIndicators: [...formData.trustIndicators, { icon: '', text: '' }]
    });
  };

  const removeTrustIndicator = (index: number) => {
    setFormData({
      ...formData,
      trustIndicators: formData.trustIndicators.filter((_, i) => i !== index)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Hero Section Editor</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Tagline</label>
          <input
            type="text"
            value={formData.tagline}
            onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">CTA Text</label>
          <input
            type="text"
            value={formData.ctaText}
            onChange={(e) => setFormData({ ...formData, ctaText: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">H1 Part 1</label>
          <input
            type="text"
            value={formData.h1Part1}
            onChange={(e) => setFormData({ ...formData, h1Part1: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">H1 Part 2</label>
          <input
            type="text"
            value={formData.h1Part2}
            onChange={(e) => setFormData({ ...formData, h1Part2: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">H1 Part 3</label>
          <input
            type="text"
            value={formData.h1Part3}
            onChange={(e) => setFormData({ ...formData, h1Part3: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Subtitle</label>
          <textarea
            value={formData.subtitle}
            onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <label className="block text-sm font-medium text-gray-700">Trust Indicators</label>
          <button
            type="button"
            onClick={addTrustIndicator}
            className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700"
          >
            Add Indicator
          </button>
        </div>
        
        <div className="space-y-4">
          {formData.trustIndicators.map((indicator, index) => (
            <div key={index} className="border rounded-lg p-4 bg-gray-50">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-medium text-gray-700">Trust Indicator {index + 1}</h4>
                <button
                  type="button"
                  onClick={() => removeTrustIndicator(index)}
                  className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-700"
                >
                  Remove
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Icon</label>
                  <input
                    type="text"
                    value={indicator.icon}
                    onChange={(e) => handleTrustIndicatorChange(index, 'icon', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Icon name or URL"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Text</label>
                  <input
                    type="text"
                    value={indicator.text}
                    onChange={(e) => handleTrustIndicatorChange(index, 'text', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Trust indicator text"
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