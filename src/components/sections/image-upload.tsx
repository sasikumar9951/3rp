"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { X, Upload, Image as ImageIcon } from "lucide-react";

interface ImageUploadProps {
  label: string;
  images: string[];
  onChange: (images: string[]) => void;
  maxImages?: number;
  className?: string;
}

export function ImageUpload({
  label,
  images,
  onChange,
  maxImages = 5,
  className = "",
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    // Check if adding these files would exceed the limit
    if (images.length + files.length > maxImages) {
      alert(`You can only upload a maximum of ${maxImages} images`);
      return;
    }

    setUploading(true);
    
    try {
      // Validate file types first
      const validFiles = Array.from(files).filter(file => {
        if (!file.type.startsWith('image/')) {
          alert(`${file.name} is not a valid image file`);
          return false;
        }
        return true;
      });

      if (validFiles.length === 0) {
        return;
      }

      // Create FormData and upload to S3
      const formData = new FormData();
      validFiles.forEach(file => {
        formData.append('images', file);
      });

      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to upload images');
      }

      const result = await response.json();
      const newimages = result.urls;
      // console.log("newimages", newimages);
      // console.log(newimages[0].imageUrl);
      const newImageUrl = newimages[0].imageUrl;

      onChange([...images, newImageUrl]);
    } catch (error: any) {
      console.error('Error uploading images:', error);
      alert(error.message || 'Error uploading images. Please try again.');
    } finally {
      setUploading(false);
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    onChange(newImages);
  };

  return (
    <div className={className}>
      <Label className="text-sm font-medium admin-panel" style={{ color: 'var(--admin-dark-blue)' }}>{label}</Label>
      
      {/* Upload button */}
      <div className="mt-2">
        <div
          onClick={() => fileInputRef.current?.click()}
          className="w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer flex items-center justify-center bg-transparent"
          style={{
            transition: 'none',
            backgroundColor: 'rgba(122, 133, 193, 0.1)',
            borderColor: '#7A85C1',
            pointerEvents: (uploading || images.length >= maxImages) ? 'none' : 'auto',
            opacity: (uploading || images.length >= maxImages) ? 0.5 : 1,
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
              <span className="text-sm">
                {images.length >= maxImages
                  ? `Maximum ${maxImages} images reached`
                  : `Click to upload images (${images.length}/${maxImages})`}
              </span>
              <span className="text-xs">PNG, JPG</span>
            </div>
          )}
        </div>
        
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* Image previews */}
      {images.length > 0 && (
        <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((images, index) => (
            <div key={index} className="relative">
              <div className="aspect-square rounded-lg overflow-hidden border">
                <img
                  src={images}
                  alt={`Upload ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={() => removeImage(index)}
                className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      )}
      
      {images.length > 0 && (
        <p className="mt-2 text-xs text-muted-foreground">
          {images.length} image{images.length !== 1 ? 's' : ''} selected
        </p>
      )}
    </div>
  );
}
