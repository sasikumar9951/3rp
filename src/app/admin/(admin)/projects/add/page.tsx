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
import { MultiInput } from "@/components/ui/multi-input";
import { ImageUpload } from "@/components/sections/image-upload";
import { SingleImageUpload } from "@/components/sections/single-image-upload";
import { toast } from "sonner";
import { Project } from "@/types/project";
import { ProjectCategory } from "@/generated/prisma";

export default function AdminProjectsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<Project>>({
    projectId: "",
    title: "",
    description: "",
    longDescription: "",
    category: ProjectCategory.SideProject, // Use enum value
    href: "",
    github: "",
    tags: [],
    features: [],
    techStack: [],
    mainImage: null,
    images: [],
    repoCount: 1,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/admin/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to create project");
      }

      toast.success("Project created successfully!");

      // Reset form
      setFormData({
        projectId: "",
        title: "",
        description: "",
        longDescription: "",
        category: ProjectCategory.SideProject, // Reset to enum value
        href: "",
        github: "",
        tags: [],
        features: [],
        techStack: [],
        mainImage: null,
        images: [],
        repoCount: 1,
      });
    } catch (error: any) {
      toast.error(`Error: ${error.message}`);
      console.error("Error creating project:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field: keyof Project, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="container mx-auto py-8">
      <div className="max-w-4xl mx-auto admin-bg-card rounded-lg p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold" style={{ color: 'var(--admin-dark-blue)' }}>Add New Project</h1>
        </div>
        
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="id" style={{ color: 'var(--admin-dark-blue)' }}>Project ID</Label>
                <Input
                  className="mt-2 admin-input"
                  id="id"
                  value={formData.projectId}
                  onChange={(e) => updateFormData("projectId", e.target.value)}
                  placeholder="e.g., my-awesome-project"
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
                  placeholder="Project title"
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
                placeholder="Brief project description"
                required
              />
            </div>

            <div>
              <Label htmlFor="longDescription" style={{ color: 'var(--admin-dark-blue)' }}>Long Description</Label>
              <Textarea
                className="mt-2 admin-input"
                id="longDescription"
                value={formData.longDescription}
                onChange={(e) =>
                  updateFormData("longDescription", e.target.value)
                }
                placeholder="Detailed project description with markdown support"
                rows={8}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label style={{ color: 'var(--admin-dark-blue)' }}>Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => updateFormData("category", value)}
                >
                  <SelectTrigger className="mt-2 admin-input">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="admin-bg-form">
                    {/* Map through all ProjectCategory enum values */}
                    {Object.values(ProjectCategory).map((category) => (
                      <SelectItem key={category} value={category}>
                        {formatCategoryLabel(category)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="href" style={{ color: 'var(--admin-dark-blue)' }}>Live URL</Label>
                <Input
                  className="mt-2 admin-input"
                  id="href"
                  type="url"
                  value={formData.href}
                  onChange={(e) => updateFormData("href", e.target.value)}
                  placeholder="https://project-url.com"
                />
              </div>
              <div>
                <Label htmlFor="github" style={{ color: 'var(--admin-dark-blue)' }}>GitHub URL</Label>
                <Input
                  className="mt-2 admin-input"
                  id="github"
                  type="url"
                  value={formData.github}
                  onChange={(e) => updateFormData("github", e.target.value)}
                  placeholder="https://github.com/username/repo"
                />
              </div>
            </div>

            <MultiInput
              label="Tags"
              value={formData.tags || []}
              onChange={(value) => updateFormData("tags", value)}
              placeholder="Add a tag"
            />

            <MultiInput
              label="Features"
              value={formData.features || []}
              onChange={(value) => updateFormData("features", value)}
              placeholder="Add a feature"
            />

            <MultiInput
              label="Tech Stack"
              value={formData.techStack || []}
              onChange={(value) => updateFormData("techStack", value)}
              placeholder="Add a technology"
            />

            <SingleImageUpload
              label="Main Project Image"
              image={formData.mainImage || null}
              onChange={(value) => updateFormData("mainImage", value)}
            />

            <ImageUpload
              label="Additional Project Images"
              images={formData.images || []}
              onChange={(value) => updateFormData("images", value)}
              maxImages={5}
            />

            <div className="flex gap-4">
              <Button type="submit" disabled={loading} className="admin-btn-primary">
                {loading ? "Creating..." : "Create Project"}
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

// Helper function to format category labels for display
function formatCategoryLabel(category: string): string {
  switch (category) {
    case ProjectCategory.SideProject:
      return "Side Project";
    case ProjectCategory.ClientWork:
      return "Client Work";
    case ProjectCategory.OpenSource:
      return "Open Source";
    default:
      return category
        .toLowerCase()
        .split("_")
        .map(
          (word) =>
            word.charAt(0).toUpperCase() + word.slice(1)
        )
        .join(" ");
  }
}
