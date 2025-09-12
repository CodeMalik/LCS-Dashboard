'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser,
  updateProfile,
  sendPasswordResetEmail, // ✅ Added for password reset
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { AuthContextType, User } from '@/types/auth';
import { setAuthToken, removeAuthToken, getAuthToken, decodeToken } from '@/lib/jwt';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const createUserDocument = async (firebaseUser: FirebaseUser, displayName: string, userData?: Partial<User>) => {
    const userRef = doc(db, 'superadmin', firebaseUser.uid);
    const userSnapshot = await getDoc(userRef);

    if (!userSnapshot.exists()) {
      const newUserData: User = {
        uid: firebaseUser.uid,
        email: firebaseUser.email!,
        displayName,
        role: 'superadmin',
        createdAt: new Date(),
        ...userData,
      };

      await setDoc(userRef, newUserData);
      return newUserData;
    }

    return userSnapshot.data() as User;
  };

  const signUp = async (email: string, password: string, displayName: string, userData?: Partial<User>) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      if (auth.currentUser) {
        await updateProfile(auth.currentUser, {
          displayName: displayName,
        });
      }

      const userDataDoc = await createUserDocument(userCredential.user, displayName, userData);

      const firebaseToken = await userCredential.user.getIdToken();
      setAuthToken(firebaseToken);

      setUser(userDataDoc);
    } catch (error) {
      console.error('Sign up error:', error);
      throw error;
    }
  };

  const updateUserProfile = async (updates: Partial<User>) => {
    if (!user) throw new Error('No user logged in');

    try {
      const userRef = doc(db, 'superadmin', user.uid);
      await updateDoc(userRef, updates);

      setUser((prev) => (prev ? { ...prev, ...updates } : null));
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const userRef = doc(db, 'superadmin', userCredential.user.uid);
      const userSnapshot = await getDoc(userRef);

      if (userSnapshot.exists()) {
        const userData = userSnapshot.data() as User;

        if (userData.role !== 'superadmin') {
          throw new Error('Access denied. Superadmin privileges required.');
        }

        const firebaseToken = await userCredential.user.getIdToken();
        setAuthToken(firebaseToken);

        setUser(userData);
      } else {
        throw new Error('User not found');
      }
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    }
  };

  // ✅ NEW: Password Reset Function
  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      console.error('Password reset error:', error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
      removeAuthToken();
      setUser(null);
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userRef = doc(db, 'superadmin', firebaseUser.uid);
          const userSnapshot = await getDoc(userRef);

          if (userSnapshot.exists()) {
            const userData = userSnapshot.data() as User;

            if (userData.role !== 'superadmin') {
              await firebaseSignOut(auth);
              setUser(null);
              return;
            }

            const firebaseToken = await firebaseUser.getIdToken();
            setAuthToken(firebaseToken);

            setUser(userData);
          } else {
            setUser(null);
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value: AuthContextType = {
    user,
    loading,
    signUp,
    signIn,
    signOut,
    updateUserProfile,
    resetPassword, // ✅ Exposed to components
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};