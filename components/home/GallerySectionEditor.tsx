"use client";

import { useState } from 'react';
import { GalleryData } from './types';

interface GallerySectionEditorProps {
  data: GalleryData;
  onSave: (data: GalleryData) => void;
}

export default function GallerySectionEditor({ data, onSave }: GallerySectionEditorProps) {
  const [formData, setFormData] = useState<GalleryData>(data);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave(formData);
    setSaving(false);
  };

  const handleGalleryItemChange = (index: number, field: string, value: any) => {
    const updated = [...formData.gallarysection];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, gallarysection: updated });
  };

  const addGalleryItem = () => {
    setFormData({
      ...formData,
      gallarysection: [...formData.gallarysection, { 
        id: Date.now().toString(), 
        title: '', 
        description: '', 
        image: '', 
        category: '',
        featured: false
      }]
    });
  };

  const removeGalleryItem = (index: number) => {
    setFormData({
      ...formData,
      gallarysection: formData.gallarysection.filter((_, i) => i !== index)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Gallery Section Editor</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Heading 1</label>
          <input
            type="text"
            value={formData.h21}
            onChange={(e) => setFormData({ ...formData, h21: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Heading 2</label>
          <input
            type="text"
            value={formData.h22}
            onChange={(e) => setFormData({ ...formData, h22: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <label className="block text-sm font-medium text-gray-700">Gallery Items</label>
          <button
            type="button"
            onClick={addGalleryItem}
            className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700"
          >
            Add Item
          </button>
        </div>
        
        <div className="space-y-6">
          {formData.gallarysection.map((item, index) => (
            <div key={item.id} className="border rounded-lg p-4 bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-medium text-gray-700">Gallery Item {index + 1}</h4>
                <button
                  type="button"
                  onClick={() => removeGalleryItem(index)}
                  className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-700"
                >
                  Remove
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Title</label>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => handleGalleryItemChange(index, 'title', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Category</label>
                  <input
                    type="text"
                    value={item.category}
                    onChange={(e) => handleGalleryItemChange(index, 'category', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs text-gray-600 mb-1">Image URL</label>
                  <input
                    type="text"
                    value={item.image}
                    onChange={(e) => handleGalleryItemChange(index, 'image', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs text-gray-600 mb-1">Description</label>
                  <textarea
                    value={item.description}
                    onChange={(e) => handleGalleryItemChange(index, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={item.featured}
                    onChange={(e) => handleGalleryItemChange(index, 'featured', e.target.checked)}
                    className="mr-2"
                  />
                  <label className="text-xs text-gray-600">Featured</label>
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