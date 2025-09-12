import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import React from "react";
import { SalesChart, Activities, StatsCard, TopBar, SideBar} from "@/app/components";
import ChartWrapper from "@/app/components/wrappers/ChartWrapper";

export default function DashboardPage() {
    return (
        <main className="min-h-screen bg-slate-50 p-8">
            <div className="mx-auto grid grid-cols-12 gap-6">
                <div className="col-span-3">
                    <SideBar />
                </div>

                <div className="col-span-9 flex flex-col gap-6">
                    <TopBar />

                    <div className="grid grid-cols-3 gap-4">
                        <StatsCard title="Revenue" value="$21,456" delta="+8.3%" />
                        <StatsCard title="Orders" value="1,024" delta="+2.1%" />
                        <StatsCard title="Customers" value="3,215" delta="+0.7%" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <ChartWrapper />
                        <div className="flex flex-col gap-4">
                            <SalesChart />
                            <Activities />
                        </div>
                    </div>

                    <div>
                        <Card>
                            <CardHeader>
                                <CardTitle>Orders Overview</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                        <tr>
                                            <th className="p-3 text-sm">Order</th>
                                            <th className="p-3 text-sm">Customer</th>
                                            <th className="p-3 text-sm">Status</th>
                                            <th className="p-3 text-sm">Amount</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        <tr>
                                            <td className="p-3">#1234</td>
                                            <td className="p-3">Jane Doe</td>
                                            <td className="p-3">Paid</td>
                                            <td className="p-3">$120.00</td>
                                        </tr>
                                        <tr className="bg-muted/50">
                                            <td className="p-3">#1230</td>
                                            <td className="p-3">John Smith</td>
                                            <td className="p-3">Processing</td>
                                            <td className="p-3">$340.00</td>
                                        </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </main>
    );
}
