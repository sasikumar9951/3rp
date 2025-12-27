"use client";

import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="admin-panel"
    style={{}}>
      <SidebarProvider>
        <AdminSidebar />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 admin-header px-4">
            <SidebarTrigger className="-ml-1" />
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold" style={{ color: 'var(--admin-dark-blue)' }}>Admin Dashboard</h1>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-8 admin-bg-main min-h-screen">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
