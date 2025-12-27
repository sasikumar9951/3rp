"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DatabaseProduct } from "@/types/product";

export default function ManageProducts() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [products, setProducts] = useState<DatabaseProduct[]>([]);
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
      fetchProducts();
    }
  }, [status, currentPage]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/admin/products?page=${currentPage}&limit=10`);
      const result = await response.json();

      if (!response.ok) {
        setError(result.error || "Failed to fetch products");
      } else {
        setProducts(result.products);
        setTotalPages(result.pagination.totalPages);
      }
    } catch (error) {
      setError("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId: string) => {
    if (!confirm("Are you sure you want to delete this product?")) {
      return;
    }

    setDeletingId(productId);
    try {
      const response = await fetch(`/api/admin/products/${productId}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        alert(`Error: ${result.error}`);
      } else {
        // Refresh the products list
        fetchProducts();
      }
    } catch (error) {
      alert("Failed to delete product");
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (productId: string) => {
    router.push(`/admin/products/edit/${productId}`);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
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
            Product Management
          </h1>
          <div className="flex gap-4">
            <Button
              onClick={() => router.push("/admin/products/add")}
              className="admin-btn-primary"
            >
              Add New Product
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
              All Products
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
              <p className="mt-2 text-gray-600">Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">No products found.</p>
              <Button
                onClick={() => router.push("/admin/products/add")}
                className="admin-btn-primary mt-4"
              >
                Add Your First Product
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full admin-table">
                <thead>
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold">
                      Product ID
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Title
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Price
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Description
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Image
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Date Created
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td className="py-3 px-4 font-mono text-sm">
                        {product.productId}
                      </td>
                      <td className="py-3 px-4 font-medium">
                        <div className="max-w-xs">
                          <p className="truncate" title={product.title}>
                            {product.title}
                          </p>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-semibold text-green-600">
                        {formatPrice(product.price)}
                      </td>
                      <td className="py-3 px-4 max-w-xs">
                        <p className="truncate" title={product.description}>
                          {product.description}
                        </p>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date(product.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleEdit(product.productId)}
                            className="admin-btn-secondary"
                            size="sm"
                          >
                            Edit
                          </Button>
                          <Button
                            onClick={() => handleDelete(product.productId)}
                            disabled={deletingId === product.productId}
                            className="btn-hover"
                            style={{
                              backgroundColor: deletingId === product.productId ? '#dc2626' : '#ef4444',
                              color: 'white'
                            }}
                            size="sm"
                          >
                            {deletingId === product.productId ? "Deleting..." : "Delete"}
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
