"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SingleImageUpload } from "@/components/sections/single-image-upload";
import { toast } from "sonner";
import { Review } from "@/types/review";
import { Star } from "lucide-react";

export default function AdminAddReviewPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Review>>({
    rating: 5,
    comment: "",
    customerImage: null,
    customerName: "",
    profession: "",
    show: true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/admin/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to create review");
      }

      toast.success("Review created successfully!");

      // Reset form
      setFormData({
        rating: 5,
        comment: "",
        customerImage: null,
        customerName: "",
        profession: "",
        show: true,
      });

      // Redirect to manage reviews
      router.push("/admin/reviews/manageReviews");
    } catch (error: any) {
      toast.error(`Error: ${error.message}`);
      console.error("Error creating review:", error);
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

  return (
    <div className="container mx-auto py-8">
      <div className="max-w-4xl mx-auto admin-bg-card rounded-lg p-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold" style={{ color: 'var(--admin-dark-blue)' }}>Add New Review</h1>
          <Button
            variant="outline"
            className="admin-btn-primary text-white"
            onClick={() => router.push("/admin/reviews/manageReviews")}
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
              <Label className="mb-2" htmlFor="customerName" style={{ color: 'var(--admin-dark-blue)' }}>Customer Name</Label>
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
              <Label className="mb-2" htmlFor="profession" style={{ color: 'var(--admin-dark-blue)' }}>Profession</Label>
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
            <Label className="mb-2" style={{ color: 'var(--admin-dark-blue)' }}>Rating</Label>
            <div className="flex items-center gap-2 mt-2">
              {renderStars(formData.rating || 5)}
              <span className="ml-2 text-sm text-gray-600">
                {formData.rating || 5} out of 5 stars
              </span>
            </div>
          </div>

          <div>
            <Label htmlFor="comment" className="mb-2" style={{ color: 'var(--admin-dark-blue)' }}>Review Comment</Label>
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
              {loading ? "Creating..." : "Create Review"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/admin/reviews/manageReviews")}
              disabled={loading}
              className="btn-hover"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
