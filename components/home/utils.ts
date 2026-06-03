export function getInitialDataForSection(sectionName: string): any {
  const initialData: { [key: string]: any } = {
    herosection: {
      ctaText: '',
      h1Part1: '',
      h1Part2: '',
      h1Part3: '',
      subtitle: '',
      tagline: '',
      trustIndicators: [{ icon: '', text: '' }]
    },
    aboutsection: {
      buttonText: '',
      description: '',
      heading: '',
      title: ''
    },
    faqData: {
      faqsection: [{ id: '1', question: '', answer: '' }],
      h2: ''
    },
    servicesection: {
      cta: {
        href: '/services',
        text: 'Discover What We Do'
      },
      services: [
        {
          id: 'sprinkler-installation',
          title: 'Sprinkler Installation',
          description: 'Smart watering — every time.',
          image: '',
          link: '/services/sprinkler-installation-repair',
          features: [
            'New & replacement systems',
            'Leak detection & repairs',
            'Pressure balancing for optimal flow',
            'Smart controller upgrades for efficiency',
            'Custom irrigation designs for unique landscapes',
            'System check-ups for year-round performance'
          ]
        }
      ],
      subtitle: 'Sick of constant lawn hassles? Get total solutions for a lush, worry-free yard— all in one place. Select From Our Property Services Below.',
      title: 'Tailored Landscaping Solutions for Every Yard'
    },
    servicesareasection: {
      ctaText: '',
      description: '',
      serviceAreas: {
        '1': { id: '1', name: '' }
      },
      tagline: '',
      title: ''
    },
    testimonialsection: {
      testimonials: [{
        id: '1',
        name: '',
        date: '',
        rating: 5,
        text: '',
        verified: false
      }]
    },
    trustIndicatorsSection: {
      indicators: [{
        id: '1',
        title: '',
        description: ''
      }]
    },
    galleryData: {
      gallarysection: [{
        id: '1',
        title: '',
        description: '',
        image: '',
        category: '',
        featured: false
      }],
      h21: '',
      h22: ''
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

export const tabs = [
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