"use client";

import { useState } from 'react';

interface GenericSectionEditorProps {
  sectionName: string;
  data: any;
  onSave: (data: any) => void;
}

export default function GenericSectionEditor({ sectionName, data, onSave }: GenericSectionEditorProps) {
  const [formData, setFormData] = useState<any>(data || {});
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave(formData);
    setSaving(false);
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: value
    }));
  };

  const renderField = (key: string, value: any) => {
    if (Array.isArray(value)) {
      return (
        <div className="space-y-2" key={key}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {key} (Array)
          </label>
          {value.map((item: any, index: number) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={item}
                onChange={(e) => {
                  const newArray = [...value];
                  newArray[index] = e.target.value;
                  handleInputChange(key, newArray);
                }}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
              />
              <button
                type="button"
                onClick={() => {
                  const newArray = value.filter((_: any, i: number) => i !== index);
                  handleInputChange(key, newArray);
                }}
                className="bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700"
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => handleInputChange(key, [...value, ''])}
            className="bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700"
          >
            Add Item
          </button>
        </div>
      );
    }

    if (typeof value === 'object' && value !== null) {
      return (
        <div className="border rounded-lg p-4" key={key}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {key} (Object)
          </label>
          {Object.entries(value).map(([subKey, subValue]) => (
            <div key={subKey} className="mb-2">
              <label className="block text-xs text-gray-600 mb-1">{subKey}</label>
              <input
                type="text"
                value={subValue as string}
                onChange={(e) => handleInputChange(key, {
                  ...value,
                  [subKey]: e.target.value
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          ))}
        </div>
      );
    }

    return (
      <div key={key}>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {key}
        </label>
        <textarea
          value={value || ''}
          onChange={(e) => handleInputChange(key, e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        {sectionName.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} Editor
      </h2>
      
      <div className="space-y-4">
        {Object.keys(formData).length === 0 ? (
          <div className="text-center py-8 text-gray-500 border-2 border-dashed rounded-lg">
            No data available
          </div>
        ) : (
          Object.entries(formData).map(([key, value]) => (
            <div key={key}>
              {renderField(key, value)}
            </div>
          ))
        )}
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