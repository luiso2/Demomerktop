"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Search, Bell, LayoutGrid, List, MoreVertical } from "lucide-react";
import Link from "next/link";
import { useFilesStore } from "@/store/files-store";
import { cn } from "@/lib/utils";
import { Breadcrumb } from "./breadcrumb";
import { QuickActions } from "./quick-actions";

export function FilesHeader() {
  const { searchQuery, setSearchQuery, viewMode, setViewMode } =
    useFilesStore();

  return (
    <header className="flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-2 sm:py-3 border-b bg-card sticky top-0 z-10 w-full">
      <SidebarTrigger className="-ml-1 sm:-ml-2" />

      <div className="hidden lg:block">
        <Breadcrumb />
      </div>

      <div className="flex-1 lg:hidden">
        <Breadcrumb />
      </div>

      <div className="hidden lg:flex items-center gap-2 flex-1 justify-center">
        <QuickActions />
      </div>

      <div className="hidden md:block relative max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input
          placeholder="Search files..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9 h-9 bg-card border"
        />
      </div>

      <div className="hidden sm:flex items-center gap-1 border rounded-lg p-0.5">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setViewMode("grid")}
          className={cn("size-7.5", viewMode === "grid" && "bg-muted")}
        >
          <LayoutGrid className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setViewMode("list")}
          className={cn("size-7.5", viewMode === "list" && "bg-muted")}
        >
          <List className="size-4" />
        </Button>
      </div>

      <ThemeToggle />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="sm:hidden h-8 w-8">
            <MoreVertical className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-40" align="end">
          <DropdownMenuItem>
            <Search className="size-4 mr-2" />
            Search
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
          >
            {viewMode === "grid" ? (
              <List className="size-4 mr-2" />
            ) : (
              <LayoutGrid className="size-4 mr-2" />
            )}
            {viewMode === "grid" ? "List View" : "Grid View"}
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Bell className="size-4 mr-2" />
            Notifications
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
