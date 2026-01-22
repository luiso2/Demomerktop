"use client";

import { AlertCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function UpgradeCard() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="relative space-y-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="size-3.5 text-foreground" />
          <span className="text-xs font-medium text-foreground">Merktop UI</span>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Collection of beautifully crafted business UI templates built with
          shadcn/ui.
        </p>
        <div className="text-xs text-muted-foreground text-center pt-2">
          Merktop UI Templates
        </div>
      </div>
    </div>
  );
}

