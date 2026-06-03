"use client";

import React, { useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";

interface SidebarProps {
  onHomeClick: () => void;
  onServicesClick: () => void; // Add this new prop
  onBlogsClick: () => void;
}

export default function Sidebar({ onHomeClick, onServicesClick, onBlogsClick }: SidebarProps) {
  const [showInput, setShowInput] = useState(false);
  const [location, setLocation] = useState("");

  const handleAdd = () => {
    if (!location.trim()) return;
    console.log("📍 New Location:", location);
    setLocation("");
    setShowInput(false);
  };

  return (
    <aside className="w-full bg-white sticky top-6 h-fit max-h-[calc(100vh-48px)] overflow-y-auto p-6 rounded-2xl shadow-sm border border-slate-100/80 flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <Avatar>
          <div className="bg-gradient-to-tr from-purple-500 to-blue-400 w-10 h-10 rounded-full flex items-center justify-center text-white">
            S
          </div>
        </Avatar>
        <div>
          <div className="font-semibold">Solvorr</div>
          <div className="text-xs text-muted-foreground">Admin</div>
        </div>
      </div>

      <nav className="flex flex-col gap-1 text-sm">
        <Button variant="ghost" className="justify-start">
          Overview
        </Button>
        <Button variant="ghost" className="justify-start">
          Website Metadata&apos;s
        </Button>
        <DropdownMenu>
          {/* Main button */}
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="justify-start">
              Main Website
            </Button>
          </DropdownMenuTrigger>

          {/* Main dropdown */}
          <DropdownMenuContent align="start" className="w-48">
            {/* Home */}
            <DropdownMenuItem onClick={onHomeClick}>
              Home
            </DropdownMenuItem>

            {/* Services with nested submenu */}
            <DropdownMenuSub>
              <DropdownMenuItem onClick={onServicesClick} >Services</DropdownMenuItem>
             </DropdownMenuSub>

            {/* Blogs */}
            <DropdownMenuItem onClick={onBlogsClick}>
              Blogs
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex flex-col gap-2">
          {/* Row with Locations and + button */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="justify-start">
              Locations
            </Button>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  variant="ghost"
                  className="rounded-full ml-32"
                  onClick={() => setShowInput(!showInput)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Add Location</p>
              </TooltipContent>
            </Tooltip>
          </div>

          {/* Input + Add button (toggle visible) */}
          {showInput && (
            <div className="flex items-center gap-2 pl-2">
              <Input
                placeholder="Add location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-64"
              />
              <Button onClick={handleAdd}>Add</Button>
            </div>
          )}
        </div>

        <Button variant="ghost" className="justify-start">
          Admins
        </Button>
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