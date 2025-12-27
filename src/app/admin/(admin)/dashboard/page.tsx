"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Redirect if not authenticated
  useEffect(() => {
    if (!session && status === "unauthenticated") {
      router.push("/admin");
    }
  }, [session, status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push("/admin");
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold" style={{ color: 'var(--admin-dark-blue)' }}>Admin Dashboard</h1>
          <Button onClick={handleLogout} className="admin-btn-secondary">
            Logout
          </Button>
        </div>

        <div className="admin-bg-card rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--admin-medium-blue)' }}>Session Information</h2>
          <div className="space-y-4">
            <div>
              <strong style={{ color: 'var(--admin-dark-blue)' }}>Email:</strong> 
              <span className="ml-2">{session.user?.email}</span>
            </div>
            <div>
              <strong style={{ color: 'var(--admin-dark-blue)' }}>Name:</strong> 
              <span className="ml-2">{session.user?.name}</span>
            </div>
            <div>
              <strong style={{ color: 'var(--admin-dark-blue)' }}>Role:</strong> 
              <span className="ml-2">{session.user?.role}</span>
            </div>
            <div>
              <strong style={{ color: 'var(--admin-dark-blue)' }}>User ID:</strong> 
              <span className="ml-2">{session.user?.id || "Not available"}</span>
            </div>
            <div>
              <strong style={{ color: 'var(--admin-dark-blue)' }}>Session Status:</strong>
              <span className="ml-2 text-green-600 font-medium">Active</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="admin-bg-card rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--admin-medium-blue)' }}>Quick Actions</h2>
            <div className="space-y-4">
              <Button
                onClick={() => router.push("/admin/contacts")}
                className="w-full admin-btn-primary"
              >
                Manage Contacts
              </Button>
              <Button
                onClick={() => router.push("/admin/projects/add")}
                className="w-full admin-btn-primary"
              >
                Add New Project
              </Button>
              <Button
                onClick={() => router.push("/admin/projects/manageProjects")}
                className="w-full admin-btn-primary"
              >
                Manage Projects
              </Button>
            </div>
          </div>

          <div className="admin-bg-card rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--admin-medium-blue)' }}>Dashboard Info</h2>
            <div className="space-y-2 text-sm">
              <p>Welcome to the admin dashboard!</p>
              <p>Use the quick actions to manage your site content.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
