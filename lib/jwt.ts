// lib/jwt.ts — BROWSER-SAFE Firebase Token Handler (NOT using jsonwebtoken)
'use client';

import cookies from 'js-cookie';
import { User } from '@/types/auth';

const TOKEN_NAME = 'superadmin-token';

// Save token to cookie
export const setAuthToken = (token: string): void => {
  cookies.set(TOKEN_NAME, token, {
    expires: 1, // 1 day
    secure: process.env.NODE_ENV === 'production', // HTTPS in prod
    sameSite: 'strict',
  });
};

// Get token from cookie
export const getAuthToken = (): string | undefined => {
  return cookies.get(TOKEN_NAME);
};

// Remove token from cookie
export const removeAuthToken = (): void => {
  cookies.remove(TOKEN_NAME);
};

// Manually decode JWT (Firebase ID token) — browser-safe
export const decodeToken = (token: string): any => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error('Failed to decode token:', e);
    return null;
  }
};

// Get current user from token — browser-safe
export const getCurrentUserFromToken = (): User | null => {
  const token = getAuthToken();
  if (!token) return null;

  const decoded = decodeToken(token);
  if (!decoded || !decoded.uid) return null;

  return {
    uid: decoded.uid,
    email: decoded.email || '',
    displayName: decoded.name || decoded.email?.split('@')[0] || 'Unknown',
    role: decoded.role || 'user', // You can set custom claims via Firebase Functions
    createdAt: decoded.auth_time ? new Date(decoded.auth_time * 1000) : new Date(),
    // Optional: add other fields if needed
  };
};