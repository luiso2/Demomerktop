"use client";

import * as React from "react";
import {
  ChevronDown,
  Download,
  Upload,
  FileJson,
  FileSpreadsheet,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDemoNavigation } from "@/hooks/use-demo-navigation";

export function TaskImportExport() {
  const { showSuccess, downloadFile, navigate } = useDemoNavigation();

  const handleExportJSON = () => {
    const demoData = {
      exported_at: new Date().toISOString(),
      format: "JSON",
      total_tasks: 24,
      workflows: ["Development", "Design", "Marketing"],
    };
    downloadFile("tasks-export-json", demoData);
  };

  const handleExportCSV = () => {
    const demoData = {
      exported_at: new Date().toISOString(),
      format: "CSV",
      total_tasks: 24,
      columns: ["id", "title", "status", "priority", "assignee", "due_date"],
    };
    downloadFile("tasks-export-csv", demoData);
  };

  const handleExportMarkdown = () => {
    const demoData = {
      exported_at: new Date().toISOString(),
      format: "Markdown",
      total_tasks: 24,
      sections: ["To Do", "In Progress", "Done"],
    };
    downloadFile("tasks-export-markdown", demoData);
  };

  const handleImportJSON = () => {
    showSuccess({
      title: "Import JSON",
      description: "Opening file picker for JSON import...",
    });
    navigate("/tasks/import?format=json");
  };

  const handleImportCSV = () => {
    showSuccess({
      title: "Import CSV",
      description: "Opening file picker for CSV import...",
    });
    navigate("/tasks/import?format=csv");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 hidden lg:flex">
          Import / Export
          <ChevronDown className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="flex items-center gap-2">
          <Download className="size-4" />
          Export
        </DropdownMenuLabel>
        <DropdownMenuItem onClick={handleExportJSON}>
          <FileJson className="size-4" />
          Export as JSON
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportCSV}>
          <FileSpreadsheet className="size-4" />
          Export as CSV
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportMarkdown}>
          <FileText className="size-4" />
          Export as Markdown
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuLabel className="flex items-center gap-2">
          <Upload className="size-4" />
          Import
        </DropdownMenuLabel>
        <DropdownMenuItem onClick={handleImportJSON}>
          <FileJson className="size-4" />
          Import from JSON
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleImportCSV}>
          <FileSpreadsheet className="size-4" />
          Import from CSV
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
