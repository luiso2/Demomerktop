"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Plus, Download, Upload } from "lucide-react";
import { useLeadsStore, DateFilter } from "@/store/leads-store";
import { useDemoNavigation } from "@/hooks/use-demo-navigation";

const dateFilterLabels: Record<DateFilter, string> = {
  all: "All Time",
  today: "Today",
  yesterday: "Yesterday",
  last_7_days: "Last 7 Days",
  last_30_days: "Last 30 Days",
  this_month: "This Month",
};

export function FilterSection() {
  const { dateFilter, setDateFilter } = useLeadsStore();
  const { navigate, showSuccess, downloadFile } = useDemoNavigation();

  const handleImportLeads = () => {
    showSuccess({
      title: "Import Leads",
      description: "Opening import dialog...",
    });
    navigate("/leads/import");
  };

  const handleExportCSV = () => {
    const demoData = {
      exported_at: new Date().toISOString(),
      format: "CSV",
      total_leads: 156,
      columns: ["name", "email", "company", "score", "status"],
    };
    downloadFile("leads-export-csv", demoData);
  };

  const handleExportExcel = () => {
    const demoData = {
      exported_at: new Date().toISOString(),
      format: "Excel",
      total_leads: 156,
      sheets: ["Leads", "Analytics", "Summary"],
    };
    downloadFile("leads-export-excel", demoData);
  };

  const handleCreateNew = () => {
    navigate("/leads/new");
    showSuccess({
      title: "New Lead",
      description: "Opening new lead form...",
    });
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="gap-2">
            <span>{dateFilterLabels[dateFilter]}</span>
            <ChevronDown className="size-4 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {Object.entries(dateFilterLabels).map(([key, label]) => (
            <DropdownMenuItem
              key={key}
              onClick={() => setDateFilter(key as DateFilter)}
              className={dateFilter === key ? "bg-accent" : ""}
            >
              {label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="flex items-center gap-2 sm:gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2">
              <span>Import/Export</span>
              <ChevronDown className="size-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleImportLeads}>
              <Upload className="size-4 mr-2" />
              Import Leads
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleExportCSV}>
              <Download className="size-4 mr-2" />
              Export to CSV
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleExportExcel}>
              <Download className="size-4 mr-2" />
              Export to Excel
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          className="gap-2 bg-foreground text-background hover:bg-foreground/90"
          onClick={handleCreateNew}
        >
          <Plus className="size-4" />
          <span>Create New</span>
        </Button>
      </div>
    </div>
  );
}
