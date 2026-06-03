// types/services.ts
export interface ServiceFeature {
  description: string;
}

export interface ServiceFeatures {
  image: string;
  title: string;
  description: string;
  featuresArray: ServiceFeature[];
  buttonText: string;
}

export interface ServiceStats {
  number: number;
  description: string;
}

export interface ServiceGalleryImage {
  image: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceCard {
  title: string;
  description: string;
  buttonText: string;
}

export interface ServiceMapSection {
  title: string;
  description: string;
}

export interface ServiceCTA {
  image: string;
  finalCta: string;
  finalCtaDescription: string;
  buttonText: string;
}

export interface ServiceSolution {
  title: string;
  description: string;
  imageGallery: ServiceGalleryImage[];
  buttonText: string;
}

export interface LongDescription {
  title: string;
  description: string;
}

export interface ServiceData {
  id: string;
  slug: string;
  title: string;
  heroTitle: string;
  heroSubtitle: string;
  image: string;
  stats: ServiceStats[];
  features: ServiceFeatures[];
  solution: ServiceSolution;
  card: ServiceCard;
  mapSection: ServiceMapSection;
  faqs: ServiceFAQ[];
  cta: ServiceCTA;
  longDescription?: LongDescription[];
}

export type ServiceId = 
  | 'faqimage'
  | 'landscaping' 
  | 'lawn-health'
  | 'pest-control'
  | 'sprinkler-system-installation'
  | 'sprinkler-system-repair'
  | 'tree-care';