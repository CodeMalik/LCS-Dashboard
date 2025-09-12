import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {recent} from "@/lib/data"
import React from "react";

export default function RecentActivity() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="flex flex-col gap-3">
                    {recent.map((r) => (
                        <li key={r.id} className="flex items-center justify-between">
                            <div>
                                <div className="font-medium">{r.title}</div>
                                <div className="text-xs text-muted-foreground">{r.subtitle}</div>
                            </div>
                            <div className="font-semibold">{r.amount}</div>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}