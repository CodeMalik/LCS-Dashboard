// lib/firebaseBlogs.ts
import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface BlogPost {
  id?: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  author: string;
  createdAt: string; // ISO string
  published: boolean;
}

const COLLECTION_NAME = 'blogs';

export const getAllBlogs = async (): Promise<BlogPost[]> => {
  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        slug: data.slug || '',
        title: data.title || '',
        summary: data.summary || '',
        content: data.content || '',
        image: data.image || '',
        author: data.author || 'Lawn Care Services',
        createdAt: data.createdAt || new Date().toISOString(),
        published: data.published ?? false,
      };
    });
  } catch (error) {
    console.error('Error fetching blogs:', error);
    throw error;
  }
};

export const createBlog = async (blog: Omit<BlogPost, 'id'>): Promise<string> => {
  try {
    const ref = await addDoc(collection(db, COLLECTION_NAME), blog);
    return ref.id;
  } catch (error) {
    console.error('Error creating blog:', error);
    throw error;
  }
};

export const updateBlog = async (id: string, blog: Partial<BlogPost>): Promise<void> => {
  try {
    await updateDoc(doc(db, COLLECTION_NAME, id), blog);
  } catch (error) {
    console.error('Error updating blog:', error);
    throw error;
  }
};

export const togglePublish = async (id: string, published: boolean): Promise<void> => {
  try {
    await updateDoc(doc(db, COLLECTION_NAME, id), { published });
  } catch (error) {
    console.error('Error toggling publish status:', error);
    throw error;
  }
};

export const deleteBlog = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
  } catch (error) {
    console.error('Error deleting blog:', error);
    throw error;
  }
};
