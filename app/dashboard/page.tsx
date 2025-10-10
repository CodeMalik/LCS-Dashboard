'use client';

import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React, { useState } from "react";
import { SalesChart, Activities, StatsCard, SideBar } from "@/app/components";
import ChartWrapper from "@/app/components/wrappers/ChartWrapper";
import Home from "@/components/Home";

export default function DashboardPage() {
  const { user, signOut } = useAuth();
  const [showHome, setShowHome] = useState(false);

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const handleHomeClick = () => {
    setShowHome(true);
  };

  const handleBackToDashboard = () => {
    setShowHome(false);
  };

  return (
    <ProtectedRoute requireSuperadmin={true}>
      <div className="min-h-screen bg-gray-100">
        {/* Navbar — Full Width */}
        <nav className="bg-white shadow-sm">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-semibold text-gray-900">
                  Superadmin Dashboard
                </h1>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-700">
                  Welcome, {user?.displayName || user?.email}
                </span>
                <button
                  onClick={handleSignOut}
                  className="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content — Full Width */}
        <main className="px-4 py-6 sm:px-6 lg:px-8">
          <div className="w-full">
            <div className="grid grid-cols-12 gap-6">
              {/* Sidebar */}
              <div className="col-span-12 lg:col-span-3">
                <SideBar onHomeClick={handleHomeClick} />
              </div>

              {/* Main Content Area */}
              <div className="col-span-12 lg:col-span-9 flex flex-col gap-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <StatsCard title="Revenue" value="$21,456" delta="+8.3%" />
                  <StatsCard title="Orders" value="1,024" delta="+2.1%" />
                  <StatsCard title="Customers" value="3,215" delta="+0.7%" />
                </div>

                {/* Charts & Activities */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <ChartWrapper />
                  <div className="flex flex-col gap-4">
                    <SalesChart />
                    <Activities />
                  </div>
                </div>

                {/* Firebase Data Management Card - Shows Home component when activated */}
                <div>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle>
                        {showHome ? 'Website Content Manager' : 'Firebase Data Management'}
                      </CardTitle>
                      {showHome && (
                        <button
                          onClick={handleBackToDashboard}
                          className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors"
                        >
                          ← Back to Overview
                        </button>
                      )}
                    </CardHeader>
                    <CardContent className={showHome ? "p-0" : "p-6"}>
                      {showHome ? (
                        <div className="max-h-[600px] overflow-y-auto">
                          <Home />
                        </div>
                      ) : (
                        <div className="text-center py-8 text-gray-500">
                          <p className="mb-4">Click "Home" in the sidebar to manage your Firebase website content</p>
                          <button
                            onClick={handleHomeClick}
                            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                          >
                            Open Website Manager
                          </button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}