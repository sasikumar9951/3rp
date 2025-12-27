"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SingleImageUpload } from "@/components/sections/single-image-upload";
import { toast } from "sonner";
import { Product, DatabaseProduct } from "@/types/product";
import { ImageUp } from "lucide-react";
import { ImageUpload } from "@/components/sections/image-upload";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);
  const [fetchingProduct, setFetchingProduct] = useState(true);
  const [formData, setFormData] = useState<Partial<Product>>({
    productId: "",
    title: "",
    description: "",
    longDescription: "",
    price: 0,
    mainImage: null,
    images: null,
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (!session && status === "unauthenticated") {
      router.push("/admin");
    }
  }, [session, status, router]);

  // Fetch product data
  useEffect(() => {
    if (params?.productId && status === "authenticated") {
      fetchProduct();
    }
  }, [params?.productId, status]);

  const fetchProduct = async () => {
    try {
      setFetchingProduct(true);
      const response = await fetch(`/api/admin/products`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to fetch products");
      }

      // Find the product by ID from the products list
      const product = result.products?.find((p: DatabaseProduct) => p.productId === params?.productId);
      
      if (!product) {
        throw new Error("Product not found");
      }

      // Transform database product to form data
      setFormData({
        productId: product.productId,
        title: product.title,
        description: product.description,
        longDescription: product.longDescription,
        price: product.price,
        mainImage: product.mainImage || null,
        images: product.images || null,
      });
    } catch (error: any) {
      toast.error(`Error: ${error.message}`);
      console.error("Error fetching product:", error);
    } finally {
      setFetchingProduct(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`/api/admin/products/${params?.productId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to update product");
      }

      toast.success("Product updated successfully!");
      router.push("/admin/products/manageProducts");
    } catch (error: any) {
      toast.error(`Error: ${error.message}`);
      console.error("Error updating product:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field: keyof Product, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (status === "loading" || fetchingProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
          <p className="mt-4 text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="container mx-auto py-8">
      <div className="max-w-4xl mx-auto admin-bg-card rounded-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold" style={{ color: 'var(--admin-dark-blue)' }}>
            Edit Product
          </h1>
          <Button
            onClick={() => router.push("/admin/products/manageProducts")}
            className="admin-btn-secondary"
          >
            Back to Manage Products
          </Button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="productId" style={{ color: 'var(--admin-dark-blue)' }}>Product ID</Label>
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
              <Label htmlFor="title" style={{ color: 'var(--admin-dark-blue)' }}>Title</Label>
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
            <Label htmlFor="description" style={{ color: 'var(--admin-dark-blue)' }}>Short Description</Label>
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
            <Label htmlFor="longDescription" style={{ color: 'var(--admin-dark-blue)' }}>Long Description</Label>
            <Textarea
              className="mt-2 admin-input"
              id="longDescription"
              value={formData.longDescription}
              onChange={(e) => updateFormData("longDescription", e.target.value)}
              placeholder="Detailed product description with markdown support"
              rows={8}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="price" style={{ color: 'var(--admin-dark-blue)' }}>Price ($)</Label>
              <Input
                className="mt-2 admin-input"
                id="price"
                type="number"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={(e) => updateFormData("price", parseFloat(e.target.value) || 0)}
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
          />

          <div className="flex gap-4">
            <Button type="submit" disabled={loading} className="admin-btn-primary">
              {loading ? "Updating..." : "Update Product"}
            </Button>
            <Button
              type="button"
              className="admin-btn-secondary"
              onClick={() => router.push("/admin/products/manageProducts")}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
