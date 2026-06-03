// lib/firebaseServices.ts
import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  updateDoc
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { ServiceData, ServiceId } from '@/types/services';

const COLLECTION_NAME = 'mainservicescontent';

export const getAllServices = async (): Promise<ServiceData[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    const services: ServiceData[] = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      services.push({
        id: doc.id,
        slug: data.slug || '',
        title: data.title || '',
        heroTitle: data.heroTitle || '',
        heroSubtitle: data.heroSubtitle || '',
        image: data.image || '',
        stats: data.stats || [],
        features: data.features || [],
        solution: data.solution || { title: '', description: '', imageGallery: [], buttonText: '' },
        card: data.card || { title: '', description: '', buttonText: '' },
        mapSection: data.mapSection || { title: '', description: '' },
        faqs: data.faqs || [],
        cta: data.cta || { image: '', finalCta: '', finalCtaDescription: '', buttonText: '' },
        longDescription: data.longDescription || []
      });
    });
    
    return services;
  } catch (error) {
    console.error('Error fetching services:', error);
    throw error;
  }
};

export const getServiceById = async (id: ServiceId): Promise<ServiceData | null> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        slug: data.slug || '',
        title: data.title || '',
        heroTitle: data.heroTitle || '',
        heroSubtitle: data.heroSubtitle || '',
        image: data.image || '',
        stats: data.stats || [],
        features: data.features || [],
        solution: data.solution || { title: '', description: '', imageGallery: [], buttonText: '' },
        card: data.card || { title: '', description: '', buttonText: '' },
        mapSection: data.mapSection || { title: '', description: '' },
        faqs: data.faqs || [],
        cta: data.cta || { image: '', finalCta: '', finalCtaDescription: '', buttonText: '' },
        longDescription: data.longDescription || []
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching service:', error);
    throw error;
  }
};

export const updateService = async (id: ServiceId, serviceData: Partial<ServiceData>): Promise<void> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(docRef, serviceData);
    console.log(`Service ${id} updated successfully`);
  } catch (error) {
    console.error('Error updating service:', error);
    throw error;
  }
};