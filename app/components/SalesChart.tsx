"use client"
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Bar, BarChart, Legend, ResponsiveContainer, Tooltip, XAxis} from "recharts";
import React from "react";
import {barData} from "@/lib/data";

export default function SalesBarChart() {
    return (
        <Card className="h-56">
            <CardHeader>
                <CardTitle>Weekly Sales</CardTitle>
            </CardHeader>
            <CardContent className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData}>
                        <XAxis dataKey="name" />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="sales" />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}