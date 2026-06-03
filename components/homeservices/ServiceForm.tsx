// components/home/homeservices/ServiceForm.tsx
import React from 'react';
import { ServiceData } from '@/types/services';

interface ServiceFormProps {
  formData: ServiceData;
  onInputChange: (path: string, value: any) => void;
  onArrayChange: (path: string, index: number, value: any) => void;
  onAddArrayItem: (path: string, defaultItem: any) => void;
  onRemoveArrayItem: (path: string, index: number) => void;
  onUpdate: () => void;
  updating: boolean;
}

export const ServiceForm: React.FC<ServiceFormProps> = ({
  formData,
  onInputChange,
  onArrayChange,
  onAddArrayItem,
  onRemoveArrayItem,
  onUpdate,
  updating
}) => {
  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-4">
        <h2 className="text-xl font-bold text-slate-800">
          Editing: {formData.title}
        </h2>
        <button
          onClick={onUpdate}
          disabled={updating}
          className="bg-green-600 text-white px-5 py-2 rounded-xl font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm shadow-sm cursor-pointer"
        >
          {updating ? 'Updating...' : 'Update Service'}
        </button>
      </div>

      {/* Basic Information */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Basic Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => onInputChange('title', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Slug</label>
            <input
              type="text"
              value={formData.slug}
              onChange={(e) => onInputChange('slug', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Hero Title</label>
            <input
              type="text"
              value={formData.heroTitle}
              onChange={(e) => onInputChange('heroTitle', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Hero Subtitle</label>
            <input
              type="text"
              value={formData.heroSubtitle}
              onChange={(e) => onInputChange('heroSubtitle', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Hero Image URL</label>
            <input
              type="url"
              value={formData.image}
              onChange={(e) => onInputChange('image', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Statistics</h3>
          <button
            type="button"
            onClick={() => onAddArrayItem('stats', { number: 0, description: '' })}
            className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
          >
            Add Stat
          </button>
        </div>
        {formData.stats.map((stat, index) => (
          <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-4 border rounded-lg">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Number</label>
              <input
                type="number"
                value={stat.number}
                onChange={(e) => onArrayChange('stats', index, { number: parseInt(e.target.value) || 0 })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={stat.description}
                onChange={(e) => onArrayChange('stats', index, { description: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-end">
              <button
                type="button"
                onClick={() => onRemoveArrayItem('stats', index)}
                className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Features Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Features</h3>
          <button
            type="button"
            onClick={() => onAddArrayItem('features', {
              image: '',
              title: '',
              description: '',
              featuresArray: [{ description: '' }],
              buttonText: ''
            })}
            className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
          >
            Add Feature
          </button>
        </div>
        {formData.features.map((feature, featureIndex) => (
          <div key={featureIndex} className="mb-6 p-4 border rounded-lg">
            <div className="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Feature Image URL</label>
                <input
                  type="url"
                  value={feature.image}
                  onChange={(e) => onArrayChange('features', featureIndex, { image: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Feature Title</label>
                <input
                  type="text"
                  value={feature.title}
                  onChange={(e) => onArrayChange('features', featureIndex, { title: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Feature Description</label>
                <textarea
                  value={feature.description}
                  onChange={(e) => onArrayChange('features', featureIndex, { description: e.target.value })}
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Button Text</label>
                <input
                  type="text"
                  value={feature.buttonText}
                  onChange={(e) => onArrayChange('features', featureIndex, { buttonText: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Feature Items */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-md font-medium text-gray-700">Feature Items</h4>
                <button
                  type="button"
                  onClick={() => {
                    const currentFeatures = [...formData.features[featureIndex].featuresArray];
                    currentFeatures.push({ description: '' });
                    onArrayChange('features', featureIndex, { featuresArray: currentFeatures });
                  }}
                  className="bg-green-600 text-white px-2 py-1 rounded text-xs hover:bg-green-700 transition-colors"
                >
                  Add Item
                </button>
              </div>
              {feature.featuresArray.map((item, itemIndex) => (
                <div key={itemIndex} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => {
                      const currentFeatures = [...formData.features[featureIndex].featuresArray];
                      currentFeatures[itemIndex] = { description: e.target.value };
                      onArrayChange('features', featureIndex, { featuresArray: currentFeatures });
                    }}
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Feature description"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const currentFeatures = [...formData.features[featureIndex].featuresArray];
                      currentFeatures.splice(itemIndex, 1);
                      onArrayChange('features', featureIndex, { featuresArray: currentFeatures });
                    }}
                    className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onRemoveArrayItem('features', featureIndex)}
              className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 transition-colors"
            >
              Remove Feature
            </button>
          </div>
        ))}
      </div>

      {/* Solution Section */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Solution Section</h3>
        <div className="grid grid-cols-1 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Solution Title</label>
            <input
              type="text"
              value={formData.solution.title}
              onChange={(e) => onInputChange('solution.title', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Solution Description</label>
            <textarea
              value={formData.solution.description}
              onChange={(e) => onInputChange('solution.description', e.target.value)}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Solution Button Text</label>
            <input
              type="text"
              value={formData.solution.buttonText}
              onChange={(e) => onInputChange('solution.buttonText', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Solution Gallery Images */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-md font-medium text-gray-700">Gallery Images</h4>
            <button
              type="button"
              onClick={() => onAddArrayItem('solution.imageGallery', { image: '' })}
              className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
            >
              Add Image
            </button>
          </div>
          {formData.solution.imageGallery.map((image, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="url"
                value={image.image}
                onChange={(e) => onArrayChange('solution.imageGallery', index, { image: e.target.value })}
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Image URL"
              />
              <button
                type="button"
                onClick={() => onRemoveArrayItem('solution.imageGallery', index)}
                className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 transition-colors"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Card Section */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Card Section</h3>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Card Title</label>
            <input
              type="text"
              value={formData.card.title}
              onChange={(e) => onInputChange('card.title', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Card Description</label>
            <textarea
              value={formData.card.description}
              onChange={(e) => onInputChange('card.description', e.target.value)}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Card Button Text</label>
            <input
              type="text"
              value={formData.card.buttonText}
              onChange={(e) => onInputChange('card.buttonText', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Map Section</h3>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Map Title</label>
            <input
              type="text"
              value={formData.mapSection.title}
              onChange={(e) => onInputChange('mapSection.title', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Map Description</label>
            <textarea
              value={formData.mapSection.description}
              onChange={(e) => onInputChange('mapSection.description', e.target.value)}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* FAQs Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">FAQs</h3>
          <button
            type="button"
            onClick={() => onAddArrayItem('faqs', { question: '', answer: '' })}
            className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
          >
            Add FAQ
          </button>
        </div>
        {formData.faqs.map((faq, index) => (
          <div key={index} className="mb-4 p-4 border rounded-lg">
            <div className="grid grid-cols-1 gap-4 mb-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Question</label>
                <input
                  type="text"
                  value={faq.question}
                  onChange={(e) => onArrayChange('faqs', index, { question: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Answer</label>
                <textarea
                  value={faq.answer}
                  onChange={(e) => onArrayChange('faqs', index, { answer: e.target.value })}
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => onRemoveArrayItem('faqs', index)}
              className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 transition-colors"
            >
              Remove FAQ
            </button>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Call to Action Section</h3>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">CTA Image URL</label>
            <input
              type="url"
              value={formData.cta.image}
              onChange={(e) => onInputChange('cta.image', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Final CTA Text</label>
            <input
              type="text"
              value={formData.cta.finalCta}
              onChange={(e) => onInputChange('cta.finalCta', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">CTA Description</label>
            <textarea
              value={formData.cta.finalCtaDescription}
              onChange={(e) => onInputChange('cta.finalCtaDescription', e.target.value)}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">CTA Button Text</label>
            <input
              type="text"
              value={formData.cta.buttonText}
              onChange={(e) => onInputChange('cta.buttonText', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Long Description Section */}
      {formData.longDescription && (
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Long Description</h3>
            <button
              type="button"
              onClick={() => onAddArrayItem('longDescription', { title: '', description: '' })}
              className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
            >
              Add Section
            </button>
          </div>
          {formData.longDescription.map((desc, index) => (
            <div key={index} className="mb-4 p-4 border rounded-lg">
              <div className="grid grid-cols-1 gap-4 mb-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    value={desc.title}
                    onChange={(e) => onArrayChange('longDescription', index, { title: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={desc.description}
                    onChange={(e) => onArrayChange('longDescription', index, { description: e.target.value })}
                    rows={3}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => onRemoveArrayItem('longDescription', index)}
                className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 transition-colors"
              >
                Remove Section
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Update Button */}
      <div className="flex justify-end pt-6 border-t border-slate-100">
        <button
          onClick={onUpdate}
          disabled={updating}
          className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base shadow-sm cursor-pointer"
        >
          {updating ? 'Updating Service...' : 'Update Service'}
        </button>
      </div>
    </div>
  );
};