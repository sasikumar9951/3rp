"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
  updatedAt: string;
}

export default function AdminContacts() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [contacts, setContacts] = useState<Contact[]>([]);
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
      fetchContacts();
    }
  }, [status, currentPage]);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/contact?page=${currentPage}&limit=10`);
      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Failed to fetch contacts");
      } else {
        setContacts(result.contacts);
        setTotalPages(result.pagination.totalPages);
      }
    } catch (error) {
      setError("Failed to fetch contacts");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this contact?")) {
      return;
    }

    setDeletingId(id);
    try {
      const response = await fetch(`/api/contact/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        alert(`Error: ${result.error}`);
      } else {
        // Refresh the contacts list
        fetchContacts();
      }
    } catch (error) {
      alert("Failed to delete contact");
    } finally {
      setDeletingId(null);
    }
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
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold" style={{ color: 'var(--admin-dark-blue)' }}>
            Contact Management
          </h1>
          <Button
            onClick={() => router.push("/admin/dashboard")}
            className="admin-btn-secondary"
          >
            Back to Dashboard
          </Button>
        </div>

        <div className="admin-bg-card rounded-lg p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold" style={{ color: 'var(--admin-medium-blue)' }}>Contact Submissions</h2>
          </div>
          
            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600">{error}</p>
              </div>
            )}

            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 mx-auto" style={{ borderColor: 'var(--admin-medium-blue)' }}></div>
                <p className="mt-2 text-gray-600">Loading contacts...</p>
              </div>
            ) : contacts.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-600">No contacts found.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full admin-table">
                  <thead>
                    <tr>
                      <th className="text-left py-3 px-4 font-semibold">
                        Name
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Email
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Phone
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Message
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Date
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map((contact) => (
                      <tr key={contact.id}>
                        <td className="py-3 px-4 font-medium">{contact.name}</td>
                        <td className="py-3 px-4">
                          <a
                            href={`mailto:${contact.email}`}
                            style={{ color: 'var(--admin-medium-blue)' }}
                            className="hover:underline"
                          >
                            {contact.email}
                          </a>
                        </td>
                        <td className="py-3 px-4">
                          <a
                            href={`tel:${contact.phone}`}
                            style={{ color: 'var(--admin-medium-blue)' }}
                            className="hover:underline"
                          >
                            {contact.phone}
                          </a>
                        </td>
                        <td
                          className="py-3 px-4 max-w-xs truncate"
                          title={contact.message}
                        >
                          {contact.message}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600">
                          {new Date(contact.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <Button
                            onClick={() => handleDelete(contact.id)}
                            disabled={deletingId === contact.id}
                            style={{
                              backgroundColor: deletingId === contact.id ? '#dc2626' : '#ef4444',
                              color: 'white'
                            }}
                            size="sm"
                          >
                            {deletingId === contact.id
                              ? "Deleting..."
                              : "Delete"}
                          </Button>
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
