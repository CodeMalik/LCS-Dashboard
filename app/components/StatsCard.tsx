import React from "react";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";

export default function StatsCard({ title, value, delta }: { title: string; value: string; delta?: string }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-sm">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-baseline justify-between">
                    <div className="text-2xl font-semibold">{value}</div>
                    {delta && <div className="text-sm text-green-500">{delta}</div>}
                </div>
            </CardContent>
        </Card>
    );
}