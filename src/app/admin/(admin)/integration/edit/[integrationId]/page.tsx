"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SingleImageUpload } from "@/components/sections/single-image-upload";
import { toast } from "sonner";
import { Integration } from "@/types/integration";

export default function AdminIntegrationEditPage() {
  const router = useRouter();
  const params = useParams();
  const integrationId = params.integrationId as string;

  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [formData, setFormData] = useState<Partial<Integration>>({
    name: "",
    image: "",
  });

  // Fetch integration data on component mount
  useEffect(() => {
    const fetchIntegration = async () => {
      try {
        setFetchLoading(true);
        const response = await fetch(`/api/admin/integration/${integrationId}`);
        
        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || "Failed to fetch integration");
        }

        const data = await response.json();
        setFormData({
          name: data.integration.name,
          image: data.integration.image,
        });
      } catch (error) {
        console.error("Error fetching integration:", error);
        toast.error("Failed to fetch integration data");
        router.push("/admin/integration/manageIntegration");
      } finally {
        setFetchLoading(false);
      }
    };

    if (integrationId) {
      fetchIntegration();
    }
  }, [integrationId, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`/api/admin/integration/${integrationId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          image: formData.image || null,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to update integration");
      }

      toast.success("Integration updated successfully!");
      router.push("/admin/integration/manageIntegration");
    } catch (error) {
      console.error("Error updating integration:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to update integration"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof Integration, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  if (fetchLoading) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-center min-h-[200px]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-secondary-navy"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-navy mb-2">
          Edit Integration
        </h1>
        <p className="text-gray-600">
          Update the integration information below.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Integration Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium">
              Integration Name *
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="e.g. Stripe, PayPal, GitHub"
              required
              className="w-full"
            />
          </div>

          {/* Integration Logo/Image */}
          <div className="space-y-2">
            <SingleImageUpload
              label="Integration Logo *"
              image={formData.image || null}
              onChange={(imagePath) => handleInputChange("image", imagePath || "")}
              className="w-full"
            />
            <p className="text-sm text-gray-500">
              Upload a logo or image for this integration (required)
            </p>
          </div>

          {/* Form Actions */}
          <div className="flex gap-4 pt-6 border-t">
            <Button
              type="submit"
              disabled={loading || !formData.name?.trim() || !formData.image?.trim()}
              className="px-8 admin-btn-primary"
            >
              {loading ? "Updating..." : "Update Integration"}
            </Button>
            
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/admin/integration/manageIntegration")}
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
