"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectCategory } from "@/generated/prisma";

interface Project {
  id: string;
  projectId: string;
  category: ProjectCategory;
  href: string | null;
  github: string | null;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  features: string[];
  techStack: string[];
  images: string[];
  createdAt: string;
  updatedAt: string;
}

export default function ManageProjects() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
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
      fetchProjects();
    }
  }, [status, currentPage]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/admin/projects?page=${currentPage}&limit=10`);
      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Failed to fetch projects");
      } else {
        setProjects(result.projects);
        setTotalPages(result.pagination.totalPages);
      }
    } catch (error) {
      setError("Failed to fetch projects");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (projectId: string) => {
    if (!confirm("Are you sure you want to delete this project?")) {
      return;
    }

    setDeletingId(projectId);
    try {
      const response = await fetch(`/api/admin/projects/${projectId}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        alert(`Error: ${result.error}`);
      } else {
        // Refresh the projects list
        fetchProjects();
      }
    } catch (error) {
      alert("Failed to delete project");
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (projectId: string) => {
    router.push(`/admin/projects/edit/${projectId}`);
  };

  const getCategoryBadge = (category: ProjectCategory) => {
    const colors = {
      SideProject: "bg-blue-100 text-blue-800",
      ClientWork: "bg-green-100 text-green-800",
      OpenSource: "bg-purple-100 text-purple-800",
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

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

  return (
    <div className="min-h-screen">
      <div className="max-w-8xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold" style={{ color: 'var(--admin-dark-blue)' }}>
            Project Management
          </h1>
          <div className="flex gap-4">
            <Button
              onClick={() => router.push("/admin/projects/add")}
              className="admin-btn-primary"
            >
              Add New Project
            </Button>
            <Button
              onClick={() => router.push("/admin/dashboard")}
              className="admin-btn-secondary"
            >
              Back to Dashboard
            </Button>
          </div>
        </div>

        <div className="admin-bg-card rounded-lg p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold" style={{ color: 'var(--admin-medium-blue)' }}>
              All Projects
            </h2>
          </div>
          
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 mx-auto" style={{ borderColor: 'var(--admin-medium-blue)' }}></div>
              <p className="mt-2 text-gray-600">Loading projects...</p>
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">No projects found.</p>
              <Button
                onClick={() => router.push("/admin/projects/add")}
                className="admin-btn-primary mt-4"
              >
                Add Your First Project
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full admin-table">
                <thead>
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold">
                      Project ID
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Title
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Category
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Description
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Links
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Date Created
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => (
                    <tr key={project.id}>
                      <td className="py-3 px-4 font-mono text-sm">
                        {project.projectId}
                      </td>
                      <td className="py-3 px-4 font-medium">
                        <div className="max-w-xs">
                          <p className="truncate" title={project.title}>
                            {project.title}
                          </p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryBadge(project.category)}`}>
                          {project.category}
                        </span>
                      </td>
                      <td className="py-3 px-4 max-w-xs">
                        <p className="truncate" title={project.description}>
                          {project.description}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-col gap-1">
                          {project.href && (
                            <a
                              href={project.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: 'var(--admin-medium-blue)' }}
                              className="hover:underline text-sm"
                            >
                              Live Demo
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: 'var(--admin-medium-blue)' }}
                              className="hover:underline text-sm"
                            >
                              GitHub
                            </a>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date(project.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleEdit(project.projectId)}
                            className="admin-btn-secondary"
                            size="sm"
                          >
                            Edit
                          </Button>
                          <Button
                            onClick={() => handleDelete(project.projectId)}
                            disabled={deletingId === project.projectId}
                            className="btn-hover"
                            style={{
                              backgroundColor: deletingId === project.projectId ? '#dc2626' : '#ef4444',
                              color: 'white'
                            }}
                            size="sm"
                          >
                            {deletingId === project.projectId ? "Deleting..." : "Delete"}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-2 mt-6">
              <Button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="admin-btn-secondary"
                size="sm"
              >
                Previous
              </Button>
              <span className="text-sm px-4 py-2 rounded admin-bg-form font-medium">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="admin-btn-secondary"
                size="sm"
              >
                Next
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}