"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { X, Upload, Image as ImageIcon } from "lucide-react";

interface SingleImageUploadProps {
  label: string;
  image: string | null;
  onChange: (image: string | null) => void;
  className?: string;
}

export function SingleImageUpload({
  label,
  image,
  onChange,
  className = "",
}: SingleImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert(`${file.name} is not a valid image file`);
      return;
    }

    setUploading(true);
    
    try {
      // Create FormData and upload to S3
      const formData = new FormData();
      formData.append('images', file);

      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to upload image');
      }

      const result = await response.json();
      const images = result.urls[0]; // Get the first (and only) uploaded image URL
      // console.log("images",images);
      // console.log("images.imageUrl", images.imageUrl);

      onChange(images.imageUrl);
    } catch (error: any) {
      console.error('Error uploading image:', error);
      alert(error.message || 'Error uploading image. Please try again.');
    } finally {
      setUploading(false);
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const removeImage = () => {
    onChange(null);
  };

  return (
    <div className={className}>
      <Label className="text-sm font-medium admin-panel" style={{ color: 'var(--admin-dark-blue)' }}>{label}</Label>
      
      {/* Upload button or image preview */}
      {!image ? (
        <div className="mt-2">
          <div
            onClick={() => fileInputRef.current?.click()}
            className="w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer flex items-center justify-center bg-transparent"
            style={{
              transition: 'none',
              backgroundColor: 'rgba(122, 133, 193, 0.1)',
              borderColor: '#7A85C1',
              pointerEvents: uploading ? 'none' : 'auto',
              opacity: uploading ? 0.5 : 1,
            }}
          >
            {uploading ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                <span>Uploading...</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Upload className="h-6 w-6" />
                <span className="text-sm">Click to upload main image</span>
                <span className="text-xs">PNG, JPG</span>
              </div>
            )}
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      ) : (
        <div className="mt-2">
          <div className="relative inline-block">
            <div className="w-32 h-32 rounded-lg overflow-hidden border">
              <img
                src={image}
                alt="Main image"
                className="w-full h-full object-cover"
              />
            </div>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={removeImage}
              className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Main image selected
          </p>
        </div>
      )}
    </div>
  );
}
