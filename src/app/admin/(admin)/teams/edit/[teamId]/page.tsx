"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SingleImageUpload } from "@/components/sections/single-image-upload";
import { toast } from "sonner";
import { Team } from "@/types/team";

interface EditTeamPageProps {
  params: Promise<{
    teamId: string;
  }>;
}

export default function EditTeamPage({ params }: EditTeamPageProps) {
  const router = useRouter();
  const [teamId, setTeamId] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [formData, setFormData] = useState<Partial<Team>>({
    name: "",
    role: "",
    image: "",
    twitter: "",
    instagram: "",
    linkedin: "",
  });

  useEffect(() => {
    const getParams = async () => {
      const resolvedParams = await params;
      setTeamId(resolvedParams.teamId);
    };
    getParams();
  }, [params]);

  useEffect(() => {
    if (teamId) {
      fetchTeamMember();
    }
  }, [teamId]);

  const fetchTeamMember = async () => {
    try {
      setFetching(true);
      const response = await fetch(`/api/admin/team/${teamId}`);
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to fetch team member");
      }

      const result = await response.json();
      setFormData(result.team);
    } catch (error: any) {
      toast.error(`Error: ${error.message}`);
      router.push('/admin/teams/manageTeam');
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`/api/admin/team/${teamId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          twitter: formData.twitter || null,
          instagram: formData.instagram || null,
          linkedin: formData.linkedin || null,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to update team member");
      }

      toast.success("Team member updated successfully!");
      router.push('/admin/teams/manageTeam');
    } catch (error: any) {
      toast.error(`Error: ${error.message}`);
      console.error("Error updating team member:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field: keyof Team, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (fetching) {
    return (
      <div className="container mx-auto py-8">
        <div className="max-w-4xl mx-auto admin-bg-card rounded-lg p-8">
          <div className="flex justify-center items-center py-12">
            <p>Loading team member...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="max-w-4xl mx-auto admin-bg-card rounded-lg p-8">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold" style={{ color: 'var(--admin-dark-blue)' }}>Edit Team Member</h1>
          <Button 
            variant="outline"
            onClick={() => router.push('/admin/teams/manageTeam')}
            className="admin-btn-outline"
          >
            Back to Teams
          </Button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name" style={{ color: 'var(--admin-dark-blue)' }}>Name</Label>
              <Input
                className="mt-2 admin-input"
                id="name"
                value={formData.name || ""}
                onChange={(e) => updateFormData("name", e.target.value)}
                placeholder="Team member name"
                required
              />
            </div>
            <div>
              <Label htmlFor="role" style={{ color: 'var(--admin-dark-blue)' }}>Role</Label>
              <Input
                className="mt-2 admin-input"
                id="role"
                value={formData.role || ""}
                onChange={(e) => updateFormData("role", e.target.value)}
                placeholder="e.g., Frontend Developer, UI/UX Designer"
                required
              />
            </div>
          </div>

          <div>
            <SingleImageUpload
              label="Profile Image"
              image={formData.image || null}
              onChange={(imageUrl) => updateFormData("image", imageUrl)}
            />
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold" style={{ color: 'var(--admin-dark-blue)' }}>Social Media Links (Optional)</h3>
            
            <div>
              <Label htmlFor="twitter" style={{ color: 'var(--admin-dark-blue)' }}>Twitter URL</Label>
              <Input
                className="mt-2 admin-input"
                id="twitter"
                value={formData.twitter || ""}
                onChange={(e) => updateFormData("twitter", e.target.value)}
                placeholder="https://twitter.com/username"
              />
            </div>

            <div>
              <Label htmlFor="instagram" style={{ color: 'var(--admin-dark-blue)' }}>Instagram URL</Label>
              <Input
                className="mt-2 admin-input"
                id="instagram"
                value={formData.instagram || ""}
                onChange={(e) => updateFormData("instagram", e.target.value)}
                placeholder="https://instagram.com/username"
              />
            </div>

            <div>
              <Label htmlFor="linkedin" style={{ color: 'var(--admin-dark-blue)' }}>LinkedIn URL</Label>
              <Input
                className="mt-2 admin-input"
                id="linkedin"
                value={formData.linkedin || ""}
                onChange={(e) => updateFormData("linkedin", e.target.value)}
                placeholder="https://linkedin.com/in/username"
              />
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              type="submit"
              disabled={loading}
              style={{ color: 'white' }}
              className="hover:opacity-90 admin-btn-primary"
            >
              {loading ? "Updating..." : "Update Team Member"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push('/admin/teams/manageTeam')}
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
