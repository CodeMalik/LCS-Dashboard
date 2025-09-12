import React from "react";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import {Avatar} from "@/components/ui/avatar";

export default function Topbar() {
    return (
        <header className="flex bg-white w-full items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold">Dashboard</h1>
                <Input placeholder="Search..." className="w-[360px]" />
            </div>

            <div className="flex items-center gap-3">
                <Button variant="ghost">Export</Button>
                <Button>New</Button>
                <Avatar>
                    <div className="w-8 h-8 rounded-full bg-slate-500 text-white flex items-center justify-center">U</div>
                </Avatar>
            </div>
        </header>
    );
}