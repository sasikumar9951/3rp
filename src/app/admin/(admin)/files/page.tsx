"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
// no-op

interface ProjectItem {
  id: string;
  projectId: string;
  title: string;
}

interface StorageItem {
  id: string;
  filename: string;
  filepathins3: string;
  project?: ProjectItem | null;
  createdAt: string;
}

export default function AdminFilesPage() {
  const [open, setOpen] = useState(false);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [files, setFiles] = useState<StorageItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [filterProjectId, setFilterProjectId] = useState<string>("all");

  // Upload form state
  const [selectedProjectId, setSelectedProjectId] = useState<string>("");
  const [filename, setFilename] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [isMaster, setIsMaster] = useState<boolean>(false);
  const [openingId, setOpeningId] = useState<string | null>(null);

  useEffect(() => {
    // Fetch projects (lightweight list)
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        const items: ProjectItem[] = (data || []).map((p: any) => ({
          id: p.id,
          projectId: p.projectId,
          title: p.title,
        }));
        setProjects(items);
      })
      .catch(() => {});
  }, []);

  const loadFiles = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/storage`);
      const data = await res.json();
      if (res.ok) setFiles(data.items || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFiles();
  }, []);

  const filteredFiles = useMemo(() => {
    if (filterProjectId === "all") return files;
    if (filterProjectId === "master") return files.filter((f) => !f.project);
    return files.filter((f) => f.project?.id === filterProjectId);
  }, [files, filterProjectId]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !filename) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("filename", filename);
      // If master, send empty projectId to store as null
      fd.append("projectId", isMaster ? "" : selectedProjectId || "");

      const res = await fetch("/api/admin/storage", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data?.error || "Failed to upload");
      } else {
        setOpen(false);
        setFile(null);
        setFilename("");
        setSelectedProjectId("");
        setIsMaster(false);
        await loadFiles();
      }
    } catch (e: any) {
      alert(e?.message || "Failed to upload");
    } finally {
      setUploading(false);
    }
  };

  const handleOpen = async (id: string) => {
    try {
      setOpeningId(id);
      const res = await fetch(`/api/admin/storage/${id}`);
      const data = await res.json();
      if (!res.ok) {
        alert(data?.error || "Failed to get file link");
        return;
      }
      if (data?.signedUrl) {
        window.open(data.signedUrl, "_blank", "noopener,noreferrer");
      }
    } finally {
      setOpeningId(null);
    }
  };

  return (
    <div className="container mx-auto py-8">
      <div className="max-w-5xl mx-auto admin-bg-card rounded-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <h1
            className="text-2xl font-bold"
            style={{ color: "var(--admin-dark-blue)" }}
          >
            Files
          </h1>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button className="admin-btn-primary">Add File</Button>
            </SheetTrigger>
            <SheetContent side="right" className="admin-bg-card">
              <SheetHeader>
                <SheetTitle style={{ color: "var(--admin-dark-blue)" }}>
                  Upload File
                </SheetTitle>
              </SheetHeader>
              <form onSubmit={onSubmit} className="p-4 space-y-4">
                <div>
                  <Label
                    htmlFor="filename"
                    style={{ color: "var(--admin-dark-blue)" }}
                  >
                    Filename
                  </Label>
                  <Input
                    id="filename"
                    className="mt-2 admin-input"
                    value={filename}
                    onChange={(e) => setFilename(e.target.value)}
                    required
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="isMaster"
                    type="checkbox"
                    checked={isMaster}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setIsMaster(checked);
                      if (checked) setSelectedProjectId("");
                    }}
                  />
                  <Label
                    htmlFor="isMaster"
                    style={{ color: "var(--admin-dark-blue)" }}
                  >
                    Master (no project)
                  </Label>
                </div>
                <div>
                  <Label style={{ color: "var(--admin-dark-blue)" }}>
                    Project
                  </Label>
                  <Select
                    value={selectedProjectId}
                    onValueChange={setSelectedProjectId}
                    disabled={isMaster}
                  >
                    <SelectTrigger className="mt-2 admin-input">
                      <SelectValue placeholder="Select a project" />
                    </SelectTrigger>
                    <SelectContent className="admin-bg-form">
                      {projects.map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.title} ({p.projectId})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label
                    htmlFor="file"
                    style={{ color: "var(--admin-dark-blue)" }}
                  >
                    File
                  </Label>
                  <Input
                    id="file"
                    className="mt-2 admin-input"
                    type="file"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    required
                  />
                </div>
                <div className="pt-2">
                  <Button
                    type="submit"
                    className="admin-btn-primary"
                    disabled={uploading}
                  >
                    {uploading ? "Uploading..." : "Upload"}
                  </Button>
                </div>
              </form>
            </SheetContent>
          </Sheet>
        </div>

        {/* Filters */}
        <div className="mb-4 flex items-center gap-4">
          <div>
            <Label style={{ color: "var(--admin-dark-blue)" }}>
              Filter by Project
            </Label>
            <Select value={filterProjectId} onValueChange={setFilterProjectId}>
              <SelectTrigger className="mt-2 admin-input w-72">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="admin-bg-form">
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="master">Master (no project)</SelectItem>
                {projects.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.title} ({p.projectId})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div
              className="animate-spin rounded-full h-8 w-8 border-b-2 mx-auto"
              style={{ borderColor: "var(--admin-medium-blue)" }}
            ></div>
            <p className="mt-2 text-gray-600">Loading files...</p>
          </div>
        ) : files.length === 0 ? (
          <p className="text-gray-600">No files uploaded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-4 py-2 text-left">Filename</th>
                  <th className="px-4 py-2 text-left">Project</th>
                  <th className="px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredFiles.map((f) => (
                  <tr key={f.id}>
                    <td className="px-4 py-2">{f.filename}</td>
                    <td className="px-4 py-2">
                      {f.project?.title ?? "Master"}
                    </td>
                    <td className="px-4 py-2">
                      <button
                        className="text-blue-600 underline disabled:opacity-50"
                        type="button"
                        onClick={() => handleOpen(f.id)}
                        disabled={openingId === f.id}
                      >
                        {openingId === f.id ? "Opening..." : "Open"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
