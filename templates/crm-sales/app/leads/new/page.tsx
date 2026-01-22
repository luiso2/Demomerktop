'use client'

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";

export default function NewLeadPage() {
  const router = useRouter();

  return (
    <div className="w-full h-screen bg-background">
      <div className="flex items-center justify-between border-b border-border bg-background px-4 py-3 sm:px-6">
        <h1 className="text-xl sm:text-2xl font-medium text-foreground">
          Create New Lead
        </h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
        >
          <X className="size-5" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto p-6 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter full name"
                className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter email"
                  className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  placeholder="Enter phone"
                  className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Company
              </label>
              <input
                type="text"
                placeholder="Enter company name"
                className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Lead Source
              </label>
              <select className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:ring-2 focus:ring-primary outline-none">
                <option>Website</option>
                <option>Referral</option>
                <option>LinkedIn</option>
                <option>Cold Call</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Notes
              </label>
              <textarea
                placeholder="Enter notes about this lead"
                className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:ring-2 focus:ring-primary outline-none resize-none h-32"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-6 border-t border-border">
            <Button
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                alert("Lead created successfully! In a real app, this would save to your database.");
                router.back();
              }}
            >
              <Plus className="size-4 mr-2" />
              Create Lead
            </Button>
          </div>

          <div className="mt-8 p-4 rounded-md bg-sidebar border border-border">
            <p className="text-sm text-muted-foreground">
              💡 <strong>Demo Note:</strong> This is a demo form. In a real application, this would save the lead to your CRM database and assign it to your sales team.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
