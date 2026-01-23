"use client";

import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  BarChart3,
  Sparkles,
  Share2,
  Plus,
  FilePlus,
  UserPlus,
  Mail,
  Link2,
  Users,
} from "lucide-react";
import { useDemoNavigation } from "@/hooks/use-demo-navigation";

export function DashboardHeader() {
  const { navigate, showSuccess, showInfo, downloadFile } = useDemoNavigation();

  const handleViewProfile = (name: string) => {
    showInfo({
      title: `${name}'s Profile`,
      description: `Opening ${name}'s profile...`,
    });
    navigate(`/team/${name.toLowerCase().replace(" ", "-")}`);
  };

  const handleInviteEmail = () => {
    showSuccess({
      title: "Invite by Email",
      description: "Opening invite dialog...",
    });
    navigate("/team/invite");
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    showSuccess({
      title: "Link Copied",
      description: "Invite link copied to clipboard!",
    });
  };

  const handleManageTeam = () => {
    navigate("/team/manage");
    showSuccess({
      title: "Manage Team",
      description: "Opening team management...",
    });
  };

  const handleGenerateReport = () => {
    const reportData = {
      generated_at: new Date().toISOString(),
      type: "leads_report",
      total_leads: 156,
      conversion_rate: "12.5%",
    };
    downloadFile("leads-report", reportData);
  };

  const handleAnalyzeLeads = () => {
    showInfo({
      title: "Analyzing Leads",
      description: "AI is analyzing your leads data...",
    });
  };

  const handleSuggestFollowups = () => {
    showSuccess({
      title: "Follow-up Suggestions",
      description: "Follow up with high-score leads that haven't been contacted in 7+ days",
    });
  };

  const handleExportPDF = () => {
    showSuccess({
      title: "Exporting PDF",
      description: "Generating PDF export...",
    });
  };

  const handleShareTeam = () => {
    showInfo({
      title: "Share with Team",
      description: "Opening share dialog...",
    });
  };

  return (
    <header className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 border-b bg-card sticky top-0 z-10 w-full">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="-ml-2" />
        <div className="hidden sm:flex items-center gap-2 text-muted-foreground">
          <BarChart3 className="size-4" />
          <span className="text-sm font-medium">Dashboard</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden lg:flex items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex -space-x-2 mr-3 cursor-pointer hover:opacity-80 transition-opacity">
                <Avatar className="size-6 border-2 border-card">
                  <AvatarImage src="https://api.dicebear.com/9.x/glass/svg?seed=user1" />
                  <AvatarFallback>U1</AvatarFallback>
                </Avatar>
                <Avatar className="size-6 border-2 border-card">
                  <AvatarImage src="https://api.dicebear.com/9.x/glass/svg?seed=user2" />
                  <AvatarFallback>U2</AvatarFallback>
                </Avatar>
                <Avatar className="size-6 border-2 border-card">
                  <AvatarImage src="https://api.dicebear.com/9.x/glass/svg?seed=user3" />
                  <AvatarFallback>U3</AvatarFallback>
                </Avatar>
                <div className="flex size-6 items-center justify-center rounded-full border-2 border-card bg-muted">
                  <Plus className="size-3" />
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <div className="px-2 py-1.5">
                <p className="text-xs font-medium text-muted-foreground">
                  Team Members
                </p>
              </div>
              <DropdownMenuItem onClick={() => handleViewProfile("Sarah M.")}>
                <Avatar className="size-5 mr-2">
                  <AvatarImage src="https://api.dicebear.com/9.x/glass/svg?seed=user1" />
                  <AvatarFallback>U1</AvatarFallback>
                </Avatar>
                <span>Sarah M.</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleViewProfile("James K.")}>
                <Avatar className="size-5 mr-2">
                  <AvatarImage src="https://api.dicebear.com/9.x/glass/svg?seed=user2" />
                  <AvatarFallback>U2</AvatarFallback>
                </Avatar>
                <span>James K.</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleViewProfile("Emily R.")}>
                <Avatar className="size-5 mr-2">
                  <AvatarImage src="https://api.dicebear.com/9.x/glass/svg?seed=user3" />
                  <AvatarFallback>U3</AvatarFallback>
                </Avatar>
                <span>Emily R.</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleInviteEmail}>
                <Mail className="size-4 mr-2" />
                <span>Invite by email</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleCopyLink}>
                <Link2 className="size-4 mr-2" />
                <span>Copy invite link</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleManageTeam}>
                <Users className="size-4 mr-2" />
                <span>Manage team</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="h-5 w-px bg-border mx-2" />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="h-7 gap-1.5 hidden sm:flex"
            >
              <Sparkles className="size-3.5" />
              <span className="text-sm">Ask AI</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleGenerateReport}>Generate report</DropdownMenuItem>
            <DropdownMenuItem onClick={handleAnalyzeLeads}>Analyze leads</DropdownMenuItem>
            <DropdownMenuItem onClick={handleSuggestFollowups}>Suggest follow-ups</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="h-7 gap-1.5 hidden sm:flex"
            >
              <Share2 className="size-3.5" />
              <span className="text-sm">Share</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleCopyLink}>Copy link</DropdownMenuItem>
            <DropdownMenuItem onClick={handleExportPDF}>Export as PDF</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleShareTeam}>Share with team</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <ThemeToggle />
      </div>
    </header>
  );
}

export function WelcomeSection() {
  const { navigate, showSuccess } = useDemoNavigation();

  const handleAddProject = () => {
    navigate("/projects/new");
    showSuccess({
      title: "New Project",
      description: "Opening new project form...",
    });
  };

  const handleNewClient = () => {
    navigate("/clients/new");
    showSuccess({
      title: "New Client",
      description: "Opening new client form...",
    });
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
          Welcome Back LN!
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Let&apos;s tackle down some work
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          className="h-9 gap-1.5 bg-card hover:bg-card/80 border-border/50"
          onClick={handleAddProject}
        >
          <FilePlus className="size-4" />
          <span className="hidden sm:inline">Add Project</span>
        </Button>
        <Button
          className="h-9 gap-1.5 bg-neutral-800 hover:bg-neutral-700 text-white border border-border/50"
          onClick={handleNewClient}
        >
          <UserPlus className="size-4" />
          <span className="hidden sm:inline">New Client</span>
        </Button>
      </div>
    </div>
  );
}
