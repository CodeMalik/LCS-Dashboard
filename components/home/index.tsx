"use client";

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { SectionData } from './types';
import { tabs, getInitialDataForSection } from './utils';
import toast, { Toaster } from 'react-hot-toast';

// Import all section editors
import HeroSectionEditor from './HeroSectionEditor';
import AboutSectionEditor from './AboutSectionEditor';
import FAQSectionEditor from './FAQSectionEditor';
import ServicesSectionEditor from './ServicesSectionEditor';
import ServiceAreaSectionEditor from './ServiceAreaSectionEditor';
import TestimonialSectionEditor from './TestimonialSectionEditor';
import TrustIndicatorsSectionEditor from './TrustIndicatorsSectionEditor';
import GallerySectionEditor from './GallerySectionEditor';
import LastSectionEditor from './LastSectionEditor';
import GenericSectionEditor from './GenericSectionEditor';

export default function Home() {
  const [sections, setSections] = useState<SectionData>({});
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('herosection');
  const [saving, setSaving] = useState(false);

  const fetchSections = async () => {
    setLoading(true);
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
      toast.success('Data refreshed successfully!');
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to refresh data');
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
      toast.success(`${sectionName.replace(/([A-Z])/g, ' $1')} updated successfully!`);
    } catch (error) {
      console.error('Error updating section:', error);
      toast.error('Failed to save changes');
      throw error;
    } finally {
      setSaving(false);
    }
  };

  const handleInitializeSection = async (sectionName: string) => {
    try {
      const initialData = getInitialDataForSection(sectionName);
      await updateSection(sectionName, initialData);
      toast.success(`Section initialized successfully!`);
    } catch (error) {
      toast.error('Failed to initialize section');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading your content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10B981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: '#EF4444',
              secondary: '#fff',
            },
          },
        }}
      />
      
      <div className="w-full">
        {/* Navigation Tabs Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Website Sections</h2>
            <div className="text-xs text-slate-500 mt-0.5">
              Active: <span className="font-semibold text-purple-600">{tabs.find(tab => tab.id === activeTab)?.name}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchSections}
              disabled={loading}
              className="flex items-center space-x-2 bg-white border border-slate-200 text-slate-700 px-3 py-1.5 rounded-xl hover:bg-slate-50 transition-colors disabled:opacity-50 text-sm shadow-sm font-medium cursor-pointer"
            >
              <svg className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>Refresh Data</span>
            </button>
            <div className="text-xs text-slate-405">
              {Object.keys(sections).length} sections loaded
            </div>
          </div>
        </div>

        {/* Tabs selector */}
        <div className="mb-6">
          <nav className="flex space-x-2 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 border border-slate-200/50'
                }`}
              >
                <span className="text-base">{tab.icon}</span>
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="w-full">
          <div className="border-b border-slate-100 pb-4 mb-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-800">
                {tabs.find(tab => tab.id === activeTab)?.name} Editor
              </h3>
              {saving && (
                <div className="flex items-center space-x-2 text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  <span className="text-sm font-medium">Saving...</span>
                </div>
              )}
            </div>
          </div>

          <div className="py-2">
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

            {activeTab === 'faqData' && sections.faqData && (
              <FAQSectionEditor
                data={sections.faqData}
                onSave={(updatedData) => updateSection('faqData', updatedData)}
              />
            )}

            {activeTab === 'servicesection' && sections.servicesection && (
              <ServicesSectionEditor
                data={sections.servicesection}
                onSave={(updatedData) => updateSection('servicesection', updatedData)}
              />
            )}

            {activeTab === 'servicesareasection' && sections.servicesareasection && (
              <ServiceAreaSectionEditor
                data={sections.servicesareasection}
                onSave={(updatedData) => updateSection('servicesareasection', updatedData)}
              />
            )}

            {activeTab === 'testimonialsection' && sections.testimonialsection && (
              <TestimonialSectionEditor
                data={sections.testimonialsection}
                onSave={(updatedData) => updateSection('testimonialsection', updatedData)}
              />
            )}

            {activeTab === 'trustIndicatorsSection' && sections.trustIndicatorsSection && (
              <TrustIndicatorsSectionEditor
                data={sections.trustIndicatorsSection}
                onSave={(updatedData) => updateSection('trustIndicatorsSection', updatedData)}
              />
            )}

            {activeTab === 'galleryData' && sections.galleryData && (
              <GallerySectionEditor
                data={sections.galleryData}
                onSave={(updatedData) => updateSection('galleryData', updatedData)}
              />
            )}

            {activeTab === 'lastsection' && sections.lastsection && (
              <LastSectionEditor
                data={sections.lastsection}
                onSave={(updatedData) => updateSection('lastsection', updatedData)}
              />
            )}

            {!sections[activeTab as keyof SectionData] && (
              <div className="text-center py-12">
                <div className="max-w-md mx-auto">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">No Data Found</h3>
                  <p className="text-slate-500 mb-6 text-sm">
                    This section hasn&apos;t been initialized yet. Click the button below to create it with default values.
                  </p>
                  <button
                    onClick={() => handleInitializeSection(activeTab)}
                    className="bg-green-600 text-white px-6 py-2.5 rounded-xl hover:bg-green-700 transition-colors duration-200 font-medium shadow-sm text-sm cursor-pointer"
                  >
                    Initialize Section
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100/60 shadow-xs">
            <div className="text-xs font-medium text-slate-500 mb-1">Total Sections</div>
            <div className="text-xl font-bold text-slate-800">{Object.keys(sections).length}</div>
          </div>
          <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100/60 shadow-xs">
            <div className="text-xs font-medium text-slate-500 mb-1">Active Section</div>
            <div className="text-xl font-bold text-purple-600 truncate">{tabs.find(tab => tab.id === activeTab)?.name}</div>
          </div>
          <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100/60 shadow-xs">
            <div className="text-xs font-medium text-slate-500 mb-1">Last Updated</div>
            <div className="text-xl font-bold text-slate-800">Just now</div>
          </div>
          <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100/60 shadow-xs">
            <div className="text-xs font-medium text-slate-500 mb-1">Status</div>
            <div className="text-xl font-bold text-green-600">Online</div>
          </div>
        </div>
      </div>
    </div>
  );
}