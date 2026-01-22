"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  LayoutGrid,
  Bell,
  Users,
  Calendar,
  Coins,
  FileText,
  ClipboardList,
  Folder,
  ChevronDown,
  ChevronRight,
  MessageSquare,
  Settings,
  HelpCircle,
  Check,
  Plus,
  X,
  Globe,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: LayoutGrid, label: "Dashboard" },
  { icon: Bell, label: "Notification" },
  { icon: Users, label: "Employees" },
  { icon: Calendar, label: "Attendance" },
  { icon: Coins, label: "Payroll", active: true },
  { icon: FileText, label: "Invoices" },
  { icon: ClipboardList, label: "Performance" },
];

const favorites = [
  { icon: Folder, label: "Reimbursements" },
  { icon: Folder, label: "Timesheets" },
  { icon: Folder, label: "Overtime Logs" },
];

const footerItems = [
  { icon: MessageSquare, label: "Feedback" },
  { icon: Settings, label: "Settings" },
  { icon: HelpCircle, label: "Help Center" },
];

export function PayrollsSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const [favoritesOpen, setFavoritesOpen] = useState(true);

  return (
    <Sidebar className="lg:border-r-0!" collapsible="offcanvas" {...props}>
      <SidebarHeader className="pb-0">
        <div className="px-2 py-3">
          <div className="flex items-center justify-between">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center justify-between gap-3 h-auto p-0 hover:bg-transparent w-full"
                >
                  <div className="flex items-center gap-2">
                    <div className="size-7 rounded-full overflow-hidden bg-linear-to-br from-purple-400 via-pink-500 to-red-500 flex items-center justify-center">
                      <div className="size-full bg-linear-to-br from-purple-400 via-pink-500 to-red-500 rounded-full ring-1 ring-white/40" />
                    </div>
                    <span className="font-medium text-muted-foreground">
                      Merktop UI
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Image
                      src="/ln.png"
                      alt="User"
                      className="size-7 object-cover rounded-full"
                      width={28}
                      height={28}
                    />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="start">
                <DropdownMenuItem>
                  <div className="flex items-center gap-3 w-full">
                    <div className="size-6 bg-linear-to-br from-purple-400 via-pink-500 to-red-500 rounded-full" />
                    <span className="font-medium">Merktop UI</span>
                    <Check className="size-4 ml-auto" />
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <div className="flex items-center gap-3 w-full">
                    <div className="size-6 bg-linear-to-br from-blue-500 to-cyan-600 rounded-full" />
                    <span>Finance Team</span>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Plus className="size-4" />
                  <span>Add new company</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="mt-4 relative">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground z-10" />
            <Input
              type="search"
              placeholder="Search Anything..."
              className="pl-8 pr-12 h-9 text-sm text-muted-foreground placeholder:text-muted-foreground bg-muted/50 border-border"
            />
            <div className="flex items-center gap-0.5 rounded border border-border bg-background px-1.5 py-0.5 shrink-0 absolute right-2 top-1/2 -translate-y-1/2">
              <span className="text-[10px] font-medium text-muted-foreground leading-none">
                ⌘
              </span>
              <Kbd className="h-auto min-w-0 px-0 py-0 text-[10px] leading-none bg-transparent border-0">
                K
              </Kbd>
            </div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    isActive={item.active}
                    className={cn(
                      "h-8 text-sm text-muted-foreground",
                      item.active && "bg-muted dark:bg-muted/50"
                    )}
                  >
                    <item.icon className="size-4" />
                    <span
                      className={cn(
                        item.active && "font-medium text-foreground"
                      )}
                    >
                      {item.label}
                    </span>
                    {item.active && (
                      <ChevronRight className="size-4 ml-auto text-muted-foreground" />
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <Collapsible open={favoritesOpen} onOpenChange={setFavoritesOpen}>
            <CollapsibleTrigger asChild>
              <SidebarGroupLabel className="h-4 pb-4 pt-2 text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground hover:bg-transparent cursor-pointer">
                <ChevronDown
                  className={cn(
                    "size-3 transition-transform mr-1",
                    !favoritesOpen && "-rotate-90"
                  )}
                />
                <span>Favorites</span>
              </SidebarGroupLabel>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {favorites.map((item) => (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton className="h-8 text-sm text-muted-foreground">
                        <item.icon className="size-4 fill-foreground" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </Collapsible>
        </SidebarGroup>

      </SidebarContent>

      <SidebarFooter className="p-4">
        <SidebarMenu>
          {footerItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton className="h-8 text-sm text-muted-foreground">
                <item.icon className="size-4" />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <div className="mt-4 text-xs text-muted-foreground text-center">
          Merktop UI Templates
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
