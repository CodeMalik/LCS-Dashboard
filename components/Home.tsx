// components/home.tsx
"use client";

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { 
  doc, 
  getDoc, 
  updateDoc
} from 'firebase/firestore';

// Types based on your Firebase structure
interface AboutSection {
  buttonText: string;
  description: string;
  heading: string;
  title: string;
}

interface FAQData {
  faqsection: string;
  h2: string;
}

interface GalleryData {
  gallarysection: string;
  h21: string;
  h22: string;
}

interface HeroSection {
  ctaText: string;
  h1Part1: string;
  h1Part2: string;
  h1Part3: string;
  subtitle: string;
  tagline: string;
  trustIndicators: string[];
}

interface LastSection {
  buttonLink: string;
  buttonText: string;
  description: string;
  heading: string;
}

interface ServiceAreaSection {
  ctaText: string;
  description: string;
  serviceArea: string[];
  tagline: string;
  title: string;
}

interface Service {
  title: string;
  description: string;
  icon: string;
}

interface ServiceSection {
  title: string;
  subtitle: string;
  cta: string;
  services: Service[];
}

interface Testimonial {
  name: string;
  position: string;
  content: string;
  rating: number;
}

interface TestimonialSection {
  heading: string;
  subheading: string;
  testimonials: Testimonial[];
}

interface Indicator {
  title: string;
  description: string;
  value: string;
}

interface TrustIndicatorsSection {
  title: string;
  subtitle: string;
  indicators: Indicator[];
}

interface SectionData {
  aboutsection?: AboutSection;
  faqData?: FAQData;
  galleryData?: GalleryData;
  herosection?: HeroSection;
  lastsection?: LastSection;
  servicesareasection?: ServiceAreaSection;
  servicesection?: ServiceSection;
  testimonialsection?: TestimonialSection;
  trustIndicatorsSection?: TrustIndicatorsSection;
}

// Hero Section Editor Component
const HeroSectionEditor = ({ 
  data, 
  onSave 
}: { 
  data: HeroSection; 
  onSave: (data: HeroSection) => void;
}) => {
  const [formData, setFormData] = useState<HeroSection>(data);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave(formData);
    setSaving(false);
  };

  const handleArrayChange = (index: number, value: string) => {
    const updated = [...formData.trustIndicators];
    updated[index] = value;
    setFormData({ ...formData, trustIndicators: updated });
  };

  const addTrustIndicator = () => {
    setFormData({
      ...formData,
      trustIndicators: [...formData.trustIndicators, '']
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
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tagline
          </label>
          <input
            type="text"
            value={formData.tagline}
            onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            CTA Text
          </label>
          <input
            type="text"
            value={formData.ctaText}
            onChange={(e) => setFormData({ ...formData, ctaText: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            H1 Part 1
          </label>
          <input
            type="text"
            value={formData.h1Part1}
            onChange={(e) => setFormData({ ...formData, h1Part1: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            H1 Part 2
          </label>
          <input
            type="text"
            value={formData.h1Part2}
            onChange={(e) => setFormData({ ...formData, h1Part2: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            H1 Part 3
          </label>
          <input
            type="text"
            value={formData.h1Part3}
            onChange={(e) => setFormData({ ...formData, h1Part3: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Subtitle
          </label>
          <textarea
            value={formData.subtitle}
            onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Trust Indicators */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Trust Indicators
          </label>
          <button
            type="button"
            onClick={addTrustIndicator}
            className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700"
          >
            Add Indicator
          </button>
        </div>
        
        <div className="space-y-2">
          {formData.trustIndicators.map((indicator, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={indicator}
                onChange={(e) => handleArrayChange(index, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Trust indicator text"
              />
              <button
                type="button"
                onClick={() => removeTrustIndicator(index)}
                className="bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700"
              >
                Remove
              </button>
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
};

// About Section Editor Component
const AboutSectionEditor = ({ 
  data, 
  onSave 
}: { 
  data: AboutSection; 
  onSave: (data: AboutSection) => void;
}) => {
  const [formData, setFormData] = useState<AboutSection>(data);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave(formData);
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">About Section Editor</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Title
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Heading
          </label>
          <input
            type="text"
            value={formData.heading}
            onChange={(e) => setFormData({ ...formData, heading: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Button Text
          </label>
          <input
            type="text"
            value={formData.buttonText}
            onChange={(e) => setFormData({ ...formData, buttonText: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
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
};

// Add similar editor components for other sections...
// For now, I'll create a generic editor for the remaining sections

const GenericSectionEditor = ({ 
  sectionName, 
  data, 
  onSave 
}: { 
  sectionName: string;
  data: any; 
  onSave: (data: any) => void;
}) => {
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
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {key} (Array)
          </label>
          {value.map((item, index) => (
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
                  const newArray = value.filter((_, i) => i !== index);
                  handleInputChange(key, newArray);
                }}
                className="bg-red-600 text-white px-3 py-2 rounded-lg"
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => handleInputChange(key, [...value, ''])}
            className="bg-green-600 text-white px-3 py-2 rounded-lg"
          >
            Add Item
          </button>
        </div>
      );
    }

    if (typeof value === 'object' && value !== null) {
      return (
        <div className="border rounded-lg p-4">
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          ))}
        </div>
      );
    }

    return (
      <div>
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
};

export default function Home() {
  const [sections, setSections] = useState<SectionData>({});
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('herosection');
  const [saving, setSaving] = useState(false);

  const mainsiteRef = doc(db, 'mainsite', 'website');

  const fetchSections = async () => {
    try {
      const collections = [
        'aboutsection', 'faqData', 'galleryData', 'herosection',
        'lastsection', 'servicesareasection', 'servicesection',
        'testimonialsection', 'trustIndicatorsSection'
      ];

      const data: any = {};

      for (const coll of collections) {
        const docRef = doc(db, 'mainsite', coll);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          data[coll] = docSnap.data();
        }
      }

      setSections(data as SectionData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSections();
  }, []);

  const updateSection = async (sectionName: string, data: any) => {
    setSaving(true);
    try {
      const docRef = doc(db, 'mainsite', sectionName);
      await updateDoc(docRef, data);
      await fetchSections(); // Refresh data
    } catch (error) {
      console.error('Error updating section:', error);
      throw error;
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: 'herosection', name: 'Hero Section', icon: '🏠' },
    { id: 'aboutsection', name: 'About Section', icon: 'ℹ️' },
    { id: 'servicesection', name: 'Services', icon: '🛠️' },
    { id: 'servicesareasection', name: 'Service Area', icon: '📍' },
    { id: 'testimonialsection', name: 'Testimonials', icon: '⭐' },
    { id: 'trustIndicatorsSection', name: 'Trust Indicators', icon: '🛡️' },
    { id: 'galleryData', name: 'Gallery', icon: '🖼️' },
    { id: 'faqData', name: 'FAQ', icon: '❓' },
    { id: 'lastsection', name: 'Last Section', icon: '🔚' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Website Content Manager</h1>
            <button
              onClick={fetchSections}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Refresh Data
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-1 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          {saving && (
            <div className="mb-4 p-3 bg-blue-50 text-blue-700 rounded-lg flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-700 mr-2"></div>
              Saving changes...
            </div>
          )}

          {activeTab === 'herosection' && sections.herosection && (
            <HeroSectionEditor
              data={sections.herosection}
              onSave={(updatedData) => updateSection('herosection', updatedData)}
            />
          )}

          {activeTab === 'aboutsection' && sections.aboutsection && (
            <AboutSectionEditor
              data={sections.aboutsection}
              onSave={(updatedData) => updateSection('aboutsection', updatedData)}
            />
          )}

          {/* Generic editors for other sections */}
          {activeTab === 'servicesection' && (
            <GenericSectionEditor
              sectionName="servicesection"
              data={sections.servicesection}
              onSave={(updatedData) => updateSection('servicesection', updatedData)}
            />
          )}

          {activeTab === 'servicesareasection' && (
            <GenericSectionEditor
              sectionName="servicesareasection"
              data={sections.servicesareasection}
              onSave={(updatedData) => updateSection('servicesareasection', updatedData)}
            />
          )}

          {activeTab === 'testimonialsection' && (
            <GenericSectionEditor
              sectionName="testimonialsection"
              data={sections.testimonialsection}
              onSave={(updatedData) => updateSection('testimonialsection', updatedData)}
            />
          )}

          {activeTab === 'trustIndicatorsSection' && (
            <GenericSectionEditor
              sectionName="trustIndicatorsSection"
              data={sections.trustIndicatorsSection}
              onSave={(updatedData) => updateSection('trustIndicatorsSection', updatedData)}
            />
          )}

          {activeTab === 'galleryData' && (
            <GenericSectionEditor
              sectionName="galleryData"
              data={sections.galleryData}
              onSave={(updatedData) => updateSection('galleryData', updatedData)}
            />
          )}

          {activeTab === 'faqData' && (
            <GenericSectionEditor
              sectionName="faqData"
              data={sections.faqData}
              onSave={(updatedData) => updateSection('faqData', updatedData)}
            />
          )}

          {activeTab === 'lastsection' && (
            <GenericSectionEditor
              sectionName="lastsection"
              data={sections.lastsection}
              onSave={(updatedData) => updateSection('lastsection', updatedData)}
            />
          )}

          {!sections[activeTab as keyof SectionData] && (
            <div className="text-center py-8 text-gray-500">
              <p className="text-lg mb-4">No data found for this section.</p>
              <button
                onClick={() => {
                  const initialData = getInitialDataForSection(activeTab);
                  updateSection(activeTab, initialData);
                }}
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
              >
                Initialize Section
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Helper function to get initial data structure for each section
function getInitialDataForSection(sectionName: string): any {
  const initialData: { [key: string]: any } = {
    herosection: {
      ctaText: '',
      h1Part1: '',
      h1Part2: '',
      h1Part3: '',
      subtitle: '',
      tagline: '',
      trustIndicators: ['']
    },
    aboutsection: {
      buttonText: '',
      description: '',
      heading: '',
      title: ''
    },
    servicesection: {
      title: '',
      subtitle: '',
      cta: '',
      services: []
    },
    servicesareasection: {
      ctaText: '',
      description: '',
      serviceArea: [],
      tagline: '',
      title: ''
    },
    testimonialsection: {
      heading: '',
      subheading: '',
      testimonials: []
    },
    trustIndicatorsSection: {
      title: '',
      subtitle: '',
      indicators: []
    },
    galleryData: {
      gallarysection: '',
      h21: '',
      h22: ''
    },
    faqData: {
      faqsection: '',
      h2: ''
    },
    lastsection: {
      buttonLink: '',
      buttonText: '',
      description: '',
      heading: ''
    }
  };

  return initialData[sectionName] || {};
}