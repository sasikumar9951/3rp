"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SingleImageUpload } from "@/components/sections/single-image-upload";
import { toast } from "sonner";
import { Product } from "@/types/product";
import { ImageUpload } from "@/components/sections/image-upload";

export default function AddProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Product>>({
    productId: "",
    title: "",
    description: "",
    longDescription: "",
    price: 0,
    mainImage: null,
    images: null,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/admin/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to create product");
      }

      toast.success("Product created successfully!");

      // Reset form
      setFormData({
        productId: "",
        title: "",
        description: "",
        longDescription: "",
        price: 0,
        mainImage: null,
        images: null,
      });
    } catch (error: any) {
      toast.error(`Error: ${error.message}`);
      console.error("Error creating product:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field: keyof Product, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="container mx-auto py-8">
      <div className="max-w-4xl mx-auto admin-bg-card rounded-lg p-8">
        <div className="mb-6">
          <h1
            className="text-2xl font-bold"
            style={{ color: "var(--admin-dark-blue)" }}
          >
            Add New Product
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label
                htmlFor="productId"
                style={{ color: "var(--admin-dark-blue)" }}
              >
                Product ID
              </Label>
              <Input
                className="mt-2 admin-input"
                id="productId"
                value={formData.productId}
                onChange={(e) => updateFormData("productId", e.target.value)}
                placeholder="e.g., my-awesome-product"
                required
              />
            </div>
            <div>
              <Label
                htmlFor="title"
                style={{ color: "var(--admin-dark-blue)" }}
              >
                Title
              </Label>
              <Input
                className="mt-2 admin-input"
                id="title"
                value={formData.title}
                onChange={(e) => updateFormData("title", e.target.value)}
                placeholder="Product title"
                required
              />
            </div>
          </div>

          <div>
            <Label
              htmlFor="description"
              style={{ color: "var(--admin-dark-blue)" }}
            >
              Short Description
            </Label>
            <Textarea
              className="mt-2 admin-input"
              id="description"
              value={formData.description}
              onChange={(e) => updateFormData("description", e.target.value)}
              placeholder="Brief product description"
              required
            />
          </div>

          <div>
            <Label
              htmlFor="longDescription"
              style={{ color: "var(--admin-dark-blue)" }}
            >
              Long Description
            </Label>
            <Textarea
              className="mt-2 admin-input"
              id="longDescription"
              value={formData.longDescription}
              onChange={(e) =>
                updateFormData("longDescription", e.target.value)
              }
              placeholder="Detailed product description with markdown support"
              rows={8}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label
                htmlFor="price"
                style={{ color: "var(--admin-dark-blue)" }}
              >
                Price ($)
              </Label>
              <Input
                className="mt-2 admin-input"
                id="price"
                type="number"
                min={0}
                step="any"
                value={formData.price === 0 ? "" : formData.price}
                onChange={(e) =>
                  updateFormData(
                    "price",
                    e.target.value === "" ? 0 : parseFloat(e.target.value)
                  )
                }
                placeholder="0.00"
                required
              />
            </div>
          </div>

          <SingleImageUpload
            label="Main Product Image"
            image={formData.mainImage || null}
            onChange={(value) => updateFormData("mainImage", value)}
          />

          <ImageUpload
            label="Additional Product Images"
            images={formData.images || []}
            onChange={(value) => updateFormData("images", value)}
            maxImages={5}
          />

          <div className="flex gap-4">
            <Button
              type="submit"
              disabled={loading}
              className="admin-btn-primary"
            >
              {loading ? "Creating..." : "Create Product"}
            </Button>
            <Button
              type="button"
              className="admin-btn-secondary"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
