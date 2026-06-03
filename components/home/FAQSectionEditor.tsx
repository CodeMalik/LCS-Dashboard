"use client";

import { useState } from 'react';
import { FAQData } from './types';

interface FAQSectionEditorProps {
  data: FAQData;
  onSave: (data: FAQData) => void;
}

export default function FAQSectionEditor({ data, onSave }: FAQSectionEditorProps) {
  const [formData, setFormData] = useState<FAQData>(data);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave(formData);
    setSaving(false);
  };

  const handleFAQChange = (index: number, field: string, value: string) => {
    const updated = [...formData.faqsection];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, faqsection: updated });
  };

  const addFAQ = () => {
    setFormData({
      ...formData,
      faqsection: [...formData.faqsection, { id: Date.now().toString(), question: '', answer: '' }]
    });
  };

  const removeFAQ = (index: number) => {
    setFormData({
      ...formData,
      faqsection: formData.faqsection.filter((_, i) => i !== index)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">FAQ Section Editor</h2>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Section Heading</label>
        <input
          type="text"
          value={formData.h2}
          onChange={(e) => setFormData({ ...formData, h2: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <label className="block text-sm font-medium text-gray-700">FAQ Items</label>
          <button
            type="button"
            onClick={addFAQ}
            className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700"
          >
            Add FAQ
          </button>
        </div>
        
        <div className="space-y-4">
          {formData.faqsection.map((faq, index) => (
            <div key={faq.id} className="border rounded-lg p-4 bg-gray-50">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-medium text-gray-700">FAQ {index + 1}</h4>
                <button
                  type="button"
                  onClick={() => removeFAQ(index)}
                  className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-700"
                >
                  Remove
                </button>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Question</label>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => handleFAQChange(index, 'question', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Enter question"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Answer</label>
                  <textarea
                    value={faq.answer}
                    onChange={(e) => handleFAQChange(index, 'answer', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Enter answer"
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