"use client";

import { Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemoNavigation } from "@/hooks/use-demo-navigation";

export function ActionButtons() {
  const { navigate, showSuccess, downloadFile } = useDemoNavigation();

  const handleExport = () => {
    const demoData = {
      exported_at: new Date().toISOString(),
      type: "employees",
      total_records: 45,
      departments: ["Engineering", "Marketing", "Sales", "HR"],
    };
    downloadFile("employees-export", demoData);
  };

  const handleNewEmployee = () => {
    navigate("/employees/new");
    showSuccess({
      title: "New Employee",
      description: "Opening new employee form...",
    });
  };

  return (
    <div className="flex items-center gap-3">
      <Button variant="outline" size="sm" className="gap-2" onClick={handleExport}>
        <Download className="size-4" />
        Export
      </Button>
      <Button size="sm" className="gap-2" onClick={handleNewEmployee}>
        <Plus className="size-4" />
        New Employee
      </Button>
    </div>
  );
}
