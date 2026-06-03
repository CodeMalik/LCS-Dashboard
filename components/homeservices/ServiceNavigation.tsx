// components/home/homeservices/ServiceNavigation.tsx
import React from 'react';
import { ServiceData } from '@/types/services';

interface ServiceNavigationProps {
  services: ServiceData[];
  selectedService: ServiceData | null;
  onServiceSelect: (service: ServiceData) => void;
}

export const ServiceNavigation: React.FC<ServiceNavigationProps> = ({
  services,
  selectedService,
  onServiceSelect
}) => {
  return (
    <div className="mb-6 border-b border-slate-100 pb-6">
      <h2 className="text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wider">Select Service to Edit</h2>
      <div className="flex flex-wrap gap-2">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => onServiceSelect(service)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
              selectedService?.id === service.id
                ? 'bg-purple-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 border border-slate-200/50'
            }`}
          >
            {service.title}
          </button>
        ))}
      </div>
    </div>
  );
};