"use client";

import { FileOutput, ChevronDown, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDemoNavigation } from "@/hooks/use-demo-navigation";

export function ActionButtons() {
  const { navigate, showSuccess, downloadFile } = useDemoNavigation();

  const handleExport = () => {
    const demoData = {
      exported_at: new Date().toISOString(),
      type: "payrolls",
      total_amount: 125000,
      employees_paid: 32,
      period: "January 2025",
    };
    downloadFile("payroll-export", demoData);
  };

  const handleNewPayroll = () => {
    navigate("/payrolls/new");
    showSuccess({
      title: "New Payroll",
      description: "Opening new payroll form...",
    });
  };

  const handleBulkImport = () => {
    showSuccess({
      title: "Bulk Import",
      description: "Opening import dialog...",
    });
    navigate("/payrolls/import");
  };

  const handleSchedulePayroll = () => {
    showSuccess({
      title: "Schedule Payroll",
      description: "Opening scheduler...",
    });
    navigate("/payrolls/schedule");
  };

  return (
    <div className="flex items-center gap-3">
      <Button variant="outline" size="sm" className="gap-2" onClick={handleExport}>
        <FileOutput className="size-4" />
        Export
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            size="sm"
            className="gap-2 bg-foreground text-background hover:bg-foreground/90"
          >
            New
            <div className="h-4 w-px bg-background/20" />
            <ChevronDown className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem onClick={handleNewPayroll}>
            <Plus className="size-4 mr-2" />
            New Payroll
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleBulkImport}>
            <Plus className="size-4 mr-2" />
            Bulk Import
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleSchedulePayroll}>
            <Plus className="size-4 mr-2" />
            Schedule Payroll
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
