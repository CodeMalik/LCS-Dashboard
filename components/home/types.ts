export interface AboutSection {
  buttonText: string;
  description: string;
  heading: string;
  title: string;
}

export interface FAQItem {
  answer: string;
  id: string;
  question: string;
}

export interface FAQData {
  faqsection: FAQItem[];
  h2: string;
}

export interface GalleryItem {
  category: string;
  description: string;
  featured: boolean;
  id: string;
  image: string;
  title: string;
}

export interface GalleryData {
  gallarysection: GalleryItem[];
  h21: string;
  h22: string;
}

export interface HeroSection {
  ctaText: string;
  h1Part1: string;
  h1Part2: string;
  h1Part3: string;
  subtitle: string;
  tagline: string;
  trustIndicators: Array<{
    icon: string;
    text: string;
  }>;
}

export interface LastSection {
  buttonLink: string;
  buttonText: string;
  description: string;
  heading: string;
}

export interface ServiceAreaItem {
  id: string;
  name: string;
}

export interface ServiceAreaSection {
  ctaText: string;
  description: string;
  serviceAreas: { [key: string]: ServiceAreaItem };
  tagline: string;
  title: string;
}

export interface ServiceCTAMap {
  href: string;
  text: string;
}

export interface Service {
  description: string;
  features: string[]; // Changed to array of strings
  id: string;
  image: string;
  link: string; // Changed from cta to link
  title: string;
}

export interface ServiceSection {
  cta: ServiceCTAMap;
  services: Service[];
  subtitle: string;
  title: string;
}

export interface Testimonial {
  date: string;
  id: string;
  name: string;
  rating: number;
  text: string;
  verified: boolean;
}

export interface TestimonialSection {
  testimonials: Testimonial[];
}

export interface TrustIndicator {
  description: string;
  id: string;
  title: string;
}

export interface TrustIndicatorsSection {
  indicators: TrustIndicator[];
}

export interface SectionData {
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

export interface Tab {
  id: string;
  name: string;
  icon: string;
}