"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Team } from "@/types/team";

export default function ManageTeams() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [teams, setTeams] = useState<Team[]>([]);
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
      fetchTeams();
    }
  }, [status, currentPage]);

  const fetchTeams = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/admin/team?page=${currentPage}&limit=10`);
      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Failed to fetch teams");
      } else {
        setTeams(result.teams);
        setTotalPages(result.pagination.totalPages);
      }
    } catch (error) {
      setError("Failed to fetch teams");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (teamId: string) => {
    if (!confirm("Are you sure you want to delete this team member?")) {
      return;
    }

    setDeletingId(teamId);
    try {
      const response = await fetch(`/api/admin/team/${teamId}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        alert(`Error: ${result.error}`);
      } else {
        // Refresh the teams list
        fetchTeams();
      }
    } catch (error) {
      alert("Failed to delete team member");
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (teamId: string) => {
    router.push(`/admin/teams/edit/${teamId}`);
  };

  if (status === "loading" || loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--admin-dark-blue)' }}>Manage Team Members</h1>
        <Button 
          onClick={() => router.push('/admin/teams/add')}
          style={{color: 'white' }}
          className="hover:opacity-90 admin-btn-primary"
        >
          Add New Team Member
        </Button>
      </div>

      {teams.length === 0 ? (
        <Card className="admin-bg-card">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-lg mb-4" style={{ color: 'var(--admin-dark-blue)' }}>No team members found</p>
            <Button 
              onClick={() => router.push('/admin/teams/add')}
              style={{ backgroundColor: 'var(--admin-green)', color: 'white' }}
              className="hover:opacity-90"
            >
              Add First Team Member
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-6">
            {teams.map((team) => (
              <Card key={team.id} className="admin-bg-card">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg" style={{ color: 'var(--admin-dark-blue)' }}>
                        {team.name}
                      </CardTitle>
                      <p className="text-sm mt-1" style={{ color: 'var(--admin-light-blue)' }}>
                        {team.role}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(team.id)}
                        className="admin-btn-outline"
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(team.id)}
                        disabled={deletingId === team.id}
                        className="hover:bg-red-600"
                      >
                        {deletingId === team.id ? "Deleting..." : "Delete"}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-4">
                    {team.image && (
                      <img 
                        src={team.image} 
                        alt={team.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                    )}
                    <div className="flex-1">
                      <div className="flex gap-4 mb-4">
                        {team.twitter && (
                          <a 
                            href={team.twitter} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-500 hover:underline"
                          >
                            Twitter
                          </a>
                        )}
                        {team.instagram && (
                          <a 
                            href={team.instagram} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-pink-500 hover:underline"
                          >
                            Instagram
                          </a>
                        )}
                        {team.linkedin && (
                          <a 
                            href={team.linkedin} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-700 hover:underline"
                          >
                            LinkedIn
                          </a>
                        )}
                      </div>
                      <div className="text-xs space-y-1" style={{ color: 'var(--admin-light-blue)' }}>
                        <p>Created: {new Date(team.createdAt).toLocaleDateString()}</p>
                        <p>Updated: {new Date(team.updatedAt).toLocaleDateString()}</p>
                      </div>
                    </div>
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
