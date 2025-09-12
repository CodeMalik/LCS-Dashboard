'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { getCurrentUserFromToken } from '@/lib/jwt';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireSuperadmin?: boolean;
}

export default function ProtectedRoute({ children, requireSuperadmin = true }: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      const tokenUser = getCurrentUserFromToken();
      
      if (!user && !tokenUser) {
        router.push('/login');
        return;
      }

      if (requireSuperadmin && user?.role !== 'superadmin') {
        router.push('/unauthorized');
        return;
      }
    }
  }, [user, loading, router, requireSuperadmin]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (requireSuperadmin && user?.role !== 'superadmin') {
    return null;
  }

  return <>{children}</>;
}