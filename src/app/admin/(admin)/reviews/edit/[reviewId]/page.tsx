"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SingleImageUpload } from "@/components/sections/single-image-upload";
import { toast } from "sonner";
import { Review } from "@/types/review";
import { Star } from "lucide-react";

export default function EditReviewPage() {
  const params = useParams();
  const router = useRouter();
  const reviewId = params.reviewId as string;
  
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [formData, setFormData] = useState<Partial<Review>>({
    rating: 5,
    comment: "",
    customerImage: null,
    customerName: "",
    profession: "",
    show: true,
  });

  useEffect(() => {
    if (reviewId) {
      fetchReview();
    }
  }, [reviewId]);

  const fetchReview = async () => {
    try {
      const response = await fetch(`/api/admin/reviews`);
      const result = await response.json();
      
      if (response.ok) {
        const review = result.reviews.find((r: Review) => r.id === reviewId);
        if (review) {
          setFormData(review);
        } else {
          toast.error("Review not found");
          router.push("/admin/reviews/manageReviews");
        }
      } else {
        toast.error("Failed to fetch review");
      }
    } catch (error) {
      toast.error("Failed to fetch review");
    } finally {
      setInitialLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`/api/admin/reviews/${reviewId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to update review");
      }

      toast.success("Review updated successfully!");
      router.push("/admin/reviews/manageReviews");
    } catch (error: any) {
      toast.error(`Error: ${error.message}`);
      console.error("Error updating review:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field: keyof Review, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const renderStars = (currentRating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-6 h-6 cursor-pointer transition-colors ${
          i < currentRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300 hover:text-yellow-200"
        }`}
        onClick={() => updateFormData("rating", i + 1)}
      />
    ));
  };

  if (initialLoading) {
    return (
      <div className="container mx-auto py-8">
        <div className="max-w-4xl mx-auto admin-bg-card rounded-lg p-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="h-10 bg-gray-200 rounded"></div>
            <div className="h-10 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="max-w-4xl mx-auto admin-bg-card rounded-lg p-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold" style={{ color: 'var(--admin-dark-blue)' }}>
            Edit Review
          </h1>
          <Button
            variant="outline"
            onClick={() => router.push("/admin/reviews/manageReviews")}
            className="admin-btn-primary"
            style={{ 
              borderColor: 'var(--admin-dark-blue)',
            }}
          >
            Back to Reviews
          </Button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="customerName" style={{ color: 'var(--admin-dark-blue)' }}>Customer Name</Label>
              <Input
                id="customerName"
                type="text"
                placeholder="Enter customer name"
                value={formData.customerName || ""}
                onChange={(e) => updateFormData("customerName", e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="profession" style={{ color: 'var(--admin-dark-blue)' }}>Profession</Label>
              <Input
                id="profession"
                type="text"
                placeholder="Enter profession"
                value={formData.profession || ""}
                onChange={(e) => updateFormData("profession", e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <Label style={{ color: 'var(--admin-dark-blue)' }}>Rating</Label>
            <div className="flex items-center gap-2 mt-2">
              {renderStars(formData.rating || 5)}
              <span className="ml-2 text-sm text-gray-600">
                {formData.rating || 5} out of 5 stars
              </span>
            </div>
          </div>

          <div>
            <Label htmlFor="comment" style={{ color: 'var(--admin-dark-blue)' }}>Review Comment</Label>
            <Textarea
              id="comment"
              placeholder="Enter the review comment"
              value={formData.comment || ""}
              onChange={(e) => updateFormData("comment", e.target.value)}
              rows={4}
              required
            />
          </div>

          <div>
            <Label style={{ color: 'var(--admin-dark-blue)' }}>Customer Image (Optional)</Label>
            <SingleImageUpload
              label="Customer Profile Image"
              image={formData.customerImage || null}
              onChange={(imageUrl) => updateFormData("customerImage", imageUrl)}
            />
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="show"
              checked={formData.show || false}
              onChange={(e) => updateFormData("show", e.target.checked)}
              className="h-4 w-4 rounded border-gray-300"
            />
            <Label
              htmlFor="show"
              style={{ color: 'var(--admin-dark-blue)' }}
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Show this review on the website
            </Label>
          </div>

          <div className="flex gap-4">
            <Button
              type="submit"
              disabled={loading}
              style={{ 
                backgroundColor: 'var(--admin-dark-blue)',
                color: 'white'
              }}
              className="hover:opacity-90 admin-btn-primary"
            >
              {loading ? "Updating..." : "Update Review"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/admin/reviews/manageReviews")}
              className="btn-hover"
              disabled={loading}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
