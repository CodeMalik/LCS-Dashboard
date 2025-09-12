export interface User {
  uid: string;
  email: string;
  displayName?: string;
  role: 'superadmin' | 'admin' | 'customer' | 'service_provider';
  createdAt: Date;
  phoneNumber?: string;
  address?: string;
  profileImage?: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUp: (email: string, password: string, displayName: string, userData?: Partial<User>) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateUserProfile: (updates: Partial<User>) => Promise<void>;
  resetPassword: (email: string) => Promise<void>; // ✅ Added — matches AuthContext
}

export interface JWTPayload {
  uid: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
}

// Additional types for lawn care services
export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  category: string;
  imageUrl: string;
  isActive: boolean;
  createdAt: Date;
}

export interface Appointment {
  id: string;
  userId: string;
  serviceId: string;
  date: Date;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}