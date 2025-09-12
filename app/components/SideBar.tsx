import React from "react";
import {Avatar} from "@/components/ui/avatar";
import {Separator} from "@/components/ui/separator";
import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
export default function Sidebar() {
    return (
        <aside className="w-72 bg-white h-screen p-4 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
                <Avatar>
                    <div className="bg-gradient-to-tr from-purple-500 to-blue-400 w-10 h-10 rounded-full flex items-center justify-center text-white">S</div>
                </Avatar>
                <div>
                    <div className="font-semibold">Solvorr</div>
                    <div className="text-xs text-muted-foreground">Admin</div>
                </div>
            </div>

            <nav className="flex flex-col gap-1 text-sm">
                <Button variant="ghost" className="justify-start">Overview</Button>
                <Button variant="ghost" className="justify-start">Website Metadata's</Button>
                <Button variant="ghost" className="justify-start">Main Website</Button>
                <Button variant="ghost" className="justify-start">Locations</Button>
                <Button variant="ghost" className="justify-start">Admins</Button>
            </nav>

            <div className="mt-6">
                <Separator />
                <div className="mt-4">
                    <div className="text-xs text-muted-foreground mb-2">Performance</div>
                    <div className="grid gap-2">
                        <Badge>Uptime: 99.98%</Badge>
                        <Badge variant="outline">API: Healthy</Badge>
                    </div>
                </div>
            </div>
        </aside>
    );
}