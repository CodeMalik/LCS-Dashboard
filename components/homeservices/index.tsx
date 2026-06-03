// components/home/homeservices/index.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { ServiceData } from '@/types/services';
import { getAllServices, updateService } from '@/lib/firebaseServices';
import { ServiceNavigation } from './ServiceNavigation';
import { ServiceForm } from './ServiceForm';

const HomeServices: React.FC = () => {
  const [services, setServices] = useState<ServiceData[]>([]);
  const [selectedService, setSelectedService] = useState<ServiceData | null>(null);
  const [formData, setFormData] = useState<ServiceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Load services on component mount
  useEffect(() => {
    loadServices();
  }, []);

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  };

  const loadServices = async () => {
    try {
      setLoading(true);
      const servicesData = await getAllServices();
      setServices(servicesData);
      if (servicesData.length > 0 && !selectedService) {
        setSelectedService(servicesData[0]);
        setFormData(servicesData[0]);
      }
    } catch (error) {
      showMessage('error', 'Failed to load services');
      console.error('Error loading services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleServiceSelect = async (service: ServiceData) => {
    setSelectedService(service);
    setFormData(service);
  };

  const handleUpdate = async () => {
    if (!formData || !selectedService) return;

    setUpdating(true);
    try {
      await updateService(selectedService.id as any, formData);
      showMessage('success', 'Service updated successfully!');
      await loadServices();
    } catch (error) {
      showMessage('error', 'Failed to update service');
      console.error('Error updating service:', error);
    } finally {
      setUpdating(false);
    }
  };

  const handleInputChange = (path: string, value: any) => {
    if (!formData) return;

    const paths = path.split('.');
    let current: any = { ...formData };
    let temp = current;

    for (let i = 0; i < paths.length - 1; i++) {
      if (!temp[paths[i]] || typeof temp[paths[i]] !== 'object') {
        temp[paths[i]] = {};
      }
      temp = temp[paths[i]];
    }

    temp[paths[paths.length - 1]] = value;
    setFormData(current);
  };

  const handleArrayChange = (path: string, index: number, value: any) => {
    if (!formData) return;

    const paths = path.split('.');
    let current: any = { ...formData };
    let temp = current;

    for (let i = 0; i < paths.length - 1; i++) {
      temp = temp[paths[i]];
    }

    const array = [...temp[paths[paths.length - 1]]];
    array[index] = { ...array[index], ...value };
    temp[paths[paths.length - 1]] = array;
    setFormData(current);
  };

  const addArrayItem = (path: string, defaultItem: any) => {
    if (!formData) return;

    const paths = path.split('.');
    let current: any = { ...formData };
    let temp = current;

    for (let i = 0; i < paths.length - 1; i++) {
      temp = temp[paths[i]];
    }

    const array = [...temp[paths[paths.length - 1]]];
    array.push(defaultItem);
    temp[paths[paths.length - 1]] = array;
    setFormData(current);
  };

  const removeArrayItem = (path: string, index: number) => {
    if (!formData) return;

    const paths = path.split('.');
    let current: any = { ...formData };
    let temp = current;

    for (let i = 0; i < paths.length - 1; i++) {
      temp = temp[paths[i]];
    }

    const array = [...temp[paths[paths.length - 1]]];
    array.splice(index, 1);
    temp[paths[paths.length - 1]] = array;
    setFormData(current);
  };

  if (loading) {
    return (
      <div className="min-h-[300px] flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-3"></div>
          <p className="text-gray-500 text-sm">Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {message && (
        <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${
          message.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'
        }`}>
          {message.text}
        </div>
      )}

      <div className="w-full">
        {/* Service Navigation */}
        <ServiceNavigation
          services={services}
          selectedService={selectedService}
          onServiceSelect={handleServiceSelect}
        />

        {/* Editing Form */}
        {formData && selectedService && (
          <ServiceForm
            formData={formData}
            onInputChange={handleInputChange}
            onArrayChange={handleArrayChange}
            onAddArrayItem={addArrayItem}
            onRemoveArrayItem={removeArrayItem}
            onUpdate={handleUpdate}
            updating={updating}
          />
        )}
      </div>
    </div>
  );
};

export default HomeServices;