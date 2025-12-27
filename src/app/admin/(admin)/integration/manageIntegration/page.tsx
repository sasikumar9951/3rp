"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Integration } from "@/types/integration";
import { toast } from "sonner";

export default function ManageIntegrations() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Redirect if not authenticated
  useEffect(() => {
    if (!session && status === "unauthenticated") {
      router.push("/admin");
    }
  }, [session, status, router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetchIntegrations();
    }
  }, [status, currentPage]);

  const fetchIntegrations = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/admin/integration?page=${currentPage}&limit=10`);
      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Failed to fetch integrations");
      } else {
        setIntegrations(result.integrations);
        setTotalPages(result.pagination.totalPages);
      }
    } catch (error) {
      setError("Failed to fetch integrations");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (integrationId: string) => {
    if (!confirm("Are you sure you want to delete this integration?")) {
      return;
    }

    setDeletingId(integrationId);
    try {
      const response = await fetch(`/api/admin/integration/${integrationId}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(`Error: ${result.error}`);
      } else {
        toast.success("Integration deleted successfully!");
        // Refresh the integrations list
        fetchIntegrations();
      }
    } catch (error) {
      toast.error("Failed to delete integration");
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (integrationId: string) => {
    router.push(`/admin/integration/edit/${integrationId}`);
  };

  if (status === "loading" || loading) {
    return (
      <div className="container mx-auto py-8">
        <div className="flex items-center justify-center min-h-[200px]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-secondary-navy"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <p className="text-red-500 mb-4">Error: {error}</p>
          <Button onClick={() => fetchIntegrations()}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--admin-dark-blue)' }}>
          Manage Integrations
        </h1>
        <Button 
          onClick={() => router.push('/admin/integration/add')}
          style={{color: 'white' }}
          className="hover:opacity-90 admin-btn-primary"
        >
          Add New Integration
        </Button>
      </div>

      {integrations.length === 0 ? (
        <Card className="admin-bg-card">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-lg mb-4" style={{ color: 'var(--admin-dark-blue)' }}>
              No integrations found
            </p>
            <Button 
              onClick={() => router.push('/admin/integration/add')}
              style={{ backgroundColor: 'var(--admin-green)', color: 'white' }}
              className="hover:opacity-90"
            >
              Add First Integration
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-6">
            {integrations.map((integration) => (
              <Card key={integration.id} className="admin-bg-card">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-4">
                      <img 
                        src={integration.image} 
                        alt={integration.name}
                        className="w-12 h-12 rounded-lg object-cover border"
                      />
                      <div>
                        <CardTitle className="text-lg" style={{ color: 'var(--admin-dark-blue)' }}>
                          {integration.name}
                        </CardTitle>
                        <p className="text-sm mt-1" style={{ color: 'var(--admin-light-blue)' }}>
                          Integration Service
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(integration.id)}
                        className="admin-btn-primary"
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(integration.id)}
                        disabled={deletingId === integration.id}
                        className="bg-red-600 btn-hover"
                      >
                        {deletingId === integration.id ? "Deleting..." : "Delete"}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-xs space-y-1" style={{ color: 'var(--admin-light-blue)' }}>
                    <p>Created: {new Date(integration.createdAt).toLocaleDateString()}</p>
                    <p>Updated: {new Date(integration.updatedAt).toLocaleDateString()}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              <Button
                variant="outline"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="admin-btn-outline"
              >
                Previous
              </Button>
              <span className="flex items-center px-4" style={{ color: 'var(--admin-dark-blue)' }}>
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="admin-btn-outline"
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
