'use client';

import { useAuth } from '@/contexts/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";
import { SalesChart, Activities, StatsCard, TopBar, SideBar } from "@/app/components";
import ChartWrapper from "@/app/components/wrappers/ChartWrapper";

export default function DashboardPage() {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <ProtectedRoute requireSuperadmin={true}>
      <div className="min-h-screen bg-gray-100">
        {/* Navbar — Full Width */}
        <nav className="bg-white shadow-sm">
          <div className="px-4 sm:px-6 lg:px-8"> {/* Removed max-w-7xl mx-auto */}
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-semibold text-gray-900">Superadmin Dashboard</h1>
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
        <main className="px-4 py-6 sm:px-6 lg:px-8"> {/* Removed max-w-7xl mx-auto */}
          <div className="w-full"> {/* Ensure full width */}
            <div className="grid grid-cols-12 gap-6">
              {/* Sidebar */}
              <div className="col-span-12 lg:col-span-3">
                <SideBar />
              </div>

              {/* Main Content Area */}
              <div className="col-span-12 lg:col-span-9 flex flex-col gap-6">
                <TopBar />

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

                {/* Orders Table */}
                <div>
                  <Card>
                    <CardHeader>
                      <CardTitle>Orders Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead>
                            <tr className="border-b border-gray-200">
                              <th className="p-3 font-medium text-gray-700">Order</th>
                              <th className="p-3 font-medium text-gray-700">Customer</th>
                              <th className="p-3 font-medium text-gray-700">Status</th>
                              <th className="p-3 font-medium text-gray-700">Amount</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-gray-100 hover:bg-gray-50">
                              <td className="p-3">#1234</td>
                              <td className="p-3">Jane Doe</td>
                              <td className="p-3">
                                <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Paid</span>
                              </td>
                              <td className="p-3 font-medium">$120.00</td>
                            </tr>
                            <tr className="border-b border-gray-100 bg-gray-50 hover:bg-gray-100">
                              <td className="p-3">#1230</td>
                              <td className="p-3">John Smith</td>
                              <td className="p-3">
                                <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">Processing</span>
                              </td>
                              <td className="p-3 font-medium">$340.00</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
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