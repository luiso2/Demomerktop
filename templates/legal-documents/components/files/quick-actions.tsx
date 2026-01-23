"use client";

import { Upload, FolderPlus, Link2, FileUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useDemoNavigation } from "@/hooks/use-demo-navigation";

export function QuickActions() {
  const { navigate, showSuccess, showInfo } = useDemoNavigation();

  const handleUploadFile = () => {
    showInfo({
      title: "Upload File",
      description: "Opening file picker...",
    });
    navigate("/documents/upload");
  };

  const handleNewFolder = () => {
    showSuccess({
      title: "New Folder",
      description: "Creating new folder...",
    });
    navigate("/documents/new-folder");
  };

  const handleShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    showSuccess({
      title: "Link Copied",
      description: "Share link copied to clipboard!",
    });
  };

  const handleImport = () => {
    showInfo({
      title: "Import Files",
      description: "Opening import dialog...",
    });
    navigate("/documents/import");
  };

  const actions = [
    { icon: Upload, label: "Upload File", shortcut: "⌘U", onClick: handleUploadFile },
    { icon: FolderPlus, label: "New Folder", shortcut: "⌘N", onClick: handleNewFolder },
    { icon: Link2, label: "Share Link", shortcut: "⌘L", onClick: handleShareLink },
    { icon: FileUp, label: "Import", shortcut: "⌘I", onClick: handleImport },
  ];

  return (
    <TooltipProvider>
      <div className="flex items-center gap-1 p-1 rounded-xl border bg-card">
        {actions.map((action) => (
          <Tooltip key={action.label}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-9 rounded-lg"
                onClick={action.onClick}
              >
                <action.icon className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="flex items-center gap-2">
              <span>{action.label}</span>
              <kbd className="px-1.5 py-0.5 text-[10px] rounded border border-muted-foreground/50">
                {action.shortcut}
              </kbd>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
