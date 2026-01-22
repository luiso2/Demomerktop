'use client'

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";

export default function NewTaskPage() {
  const router = useRouter();

  return (
    <div className="w-full h-screen bg-background">
      <div className="flex items-center justify-between border-b border-border bg-background px-4 py-3 sm:px-6">
        <h1 className="text-xl sm:text-2xl font-medium text-foreground">
          Create New Task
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
                Task Title
              </label>
              <input
                type="text"
                placeholder="Enter task title"
                className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Description
              </label>
              <textarea
                placeholder="Enter task description"
                className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:ring-2 focus:ring-primary outline-none resize-none h-32"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Status
                </label>
                <select className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:ring-2 focus:ring-primary outline-none">
                  <option>To Do</option>
                  <option>In Progress</option>
                  <option>In Review</option>
                  <option>Done</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Priority
                </label>
                <select className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:ring-2 focus:ring-primary outline-none">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Urgent</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Due Date
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Assigned To
                </label>
                <select className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:ring-2 focus:ring-primary outline-none">
                  <option>Unassigned</option>
                  <option>Sarah Wilson</option>
                  <option>Mike Chen</option>
                  <option>Emma Davis</option>
                </select>
              </div>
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
                alert("Task created successfully! In a real app, this would add the task to your Kanban board.");
                router.back();
              }}
            >
              <Plus className="size-4 mr-2" />
              Create Task
            </Button>
          </div>

          <div className="mt-8 p-4 rounded-md bg-sidebar border border-border">
            <p className="text-sm text-muted-foreground">
              💡 <strong>Demo Note:</strong> This is a demo form. In a real application, this would create a new task in your Kanban board and update the board state.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
