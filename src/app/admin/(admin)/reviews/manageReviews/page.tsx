"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/Badge";
import { Star, Edit, Trash2, Eye, EyeOff } from "lucide-react";

interface Review {
  id: string;
  rating: number;
  comment: string;
  customerImage: string | null;
  customerName: string;
  profession: string;
  show: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function ManageReviews() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [reviews, setReviews] = useState<Review[]>([]);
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
      fetchReviews();
    }
  }, [status, currentPage]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `/api/admin/reviews?page=${currentPage}&limit=10`
      );
      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Failed to fetch reviews");
      } else {
        setReviews(result.reviews);
        setTotalPages(result.pagination.totalPages);
      }
    } catch (error) {
      setError("Failed to fetch reviews");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (reviewId: string) => {
    if (!confirm("Are you sure you want to delete this review?")) {
      return;
    }

    setDeletingId(reviewId);
    try {
      const response = await fetch(`/api/admin/reviews/${reviewId}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        alert(`Error: ${result.error}`);
      } else {
        // Refresh the reviews list
        fetchReviews();
      }
    } catch (error) {
      alert("Failed to delete review");
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (reviewId: string) => {
    router.push(`/admin/reviews/edit/${reviewId}`);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  if (!session && status !== "loading") {
    return null;
  }

  if (loading) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mx-auto mb-4"></div>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1
          className="text-2xl font-bold"
          style={{ color: "var(--admin-dark-blue)" }}
        >
          Manage Reviews
        </h1>
        <Button
          onClick={() => router.push("/admin/reviews/add")}
          style={{
            color: "white",
          }}
          className="hover:opacity-90 admin-btn-primary"
        >
          Add New Review
        </Button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {reviews.length === 0 ? (
        <Card className="admin-bg-card">
          <CardContent className="text-center py-8">
            <p style={{ color: "var(--admin-dark-blue)" }}>No reviews found.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <Card key={review.id} className="admin-bg-card">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    {review.customerImage && (
                      <img
                        src={review.customerImage}
                        alt={review.customerName}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <CardTitle
                        className="text-lg"
                        style={{ color: "var(--admin-dark-blue)" }}
                      >
                        {review.customerName}
                      </CardTitle>
                      <p className="text-sm text-gray-600">
                        {review.profession}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex">{renderStars(review.rating)}</div>
                        <span className="text-sm text-gray-600">
                          ({review.rating}/5)
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center">
                    <Badge variant={review.show ? "default" : "secondary"}>
                      {review.show ? (
                        <>
                          <Eye className="w-3 h-3 mr-1" /> Visible
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3 h-3 mr-1" /> Hidden
                        </>
                      )}
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(review.id)}
                      style={{
                        borderColor: "var(--admin-dark-blue)",
                      }}
                      className="admin-btn-primary"
                    >
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(review.id)}
                      disabled={deletingId === review.id}
                      className="border-red-300 text-white btn-hover"
                      style={{
                        backgroundColor:
                          deletingId === review.id
                            ? "#dc2626"
                            : "#ef4444",
                        color: "white",
                      }}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      {deletingId === review.id ? "Deleting..." : "Delete"}
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-gray-700 leading-relaxed">
                  {review.comment}
                </p>
                <div className="mt-4 text-sm text-gray-500">
                  <p>
                    Created: {new Date(review.createdAt).toLocaleDateString()}
                  </p>
                  <p>
                    Updated: {new Date(review.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          <Button
            variant="outline"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <span className="px-4 py-2 text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
