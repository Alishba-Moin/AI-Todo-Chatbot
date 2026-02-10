/**
 * Dashboard page – Shows task list or chat interface after login.
 */
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ChatLayout } from "@/components/chat/ChatLayout";
import TaskList from "@/components/TaskList";
import { toast } from "sonner";
import { LogOut, ListTodo } from "lucide-react";

// Simple auth check (replace with real auth hook later)
const isAuthenticated = () => !!localStorage.getItem("auth_token");
const logout = () => {
  localStorage.removeItem("auth_token");
  toast.success("Logged out successfully");
  window.location.href = "/login";
};

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      toast.error("Please login to access dashboard");
      router.push("/login");
    }
  }, [router]);

  if (!isAuthenticated()) {
    return null; // Redirect handled in useEffect
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <ListTodo className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">My Dashboard</h1>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/tasks/new">
              <Button>Create New Task</Button>
            </Link>
            <Button variant="outline" onClick={logout} className="gap-2">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Toggle between TaskList and ChatLayout – or always show chat */}
        <div className="h-[calc(100vh-140px)]">
          <ChatLayout /> {/* Currently showing chat – change to <TaskList /> if needed */}
        </div>
      </main>
    </div>
  );
}