"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SingleImageUpload } from "@/components/sections/single-image-upload";
import { toast } from "sonner";
import { Integration } from "@/types/integration";

export default function AdminIntegrationsAddPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Integration>>({
    name: "",
    image: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/admin/integration", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to create integration");
      }

      toast.success("Integration created successfully!");

      // Reset form
      setFormData({
        name: "",
        image: "",
      });

      // Navigate back to integrations list
      router.push("/admin/integration/manageIntegration");
    } catch (error) {
      console.error("Error creating integration:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to create integration"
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

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-navy mb-2">
          Add New Integration
        </h1>
        <p className="text-gray-600">
          Create a new integration entry for your platform.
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
              {loading ? "Creating..." : "Create Integration"}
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
