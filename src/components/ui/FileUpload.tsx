"use client";

import { cn } from "@/lib/utils";

interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  onChange?: (files: File[]) => void;
  label?: string;
  description?: string;
  className?: string;
}

export function FileUpload({
  accept,
  multiple = false,
  onChange,
  label,
  description,
  className,
}: FileUploadProps) {
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    onChange?.(files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    onChange?.(files);
  };

  return (
    <div className={cn("space-y-1", className)}>
      {label && (
        <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider">
          {label}
        </label>
      )}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="border-2 border-dashed border-outline-variant rounded-xl p-8 text-center hover:border-primary-600 transition-colors cursor-pointer"
      >
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleChange}
          className="hidden"
          id="file-upload"
        />
        <label htmlFor="file-upload" className="cursor-pointer">
          <svg
            className="w-10 h-10 text-on-surface-variant mx-auto mb-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          <div className="font-display font-semibold text-on-surface mb-1">
            Drop files here or click to upload
          </div>
          {description && (
            <div className="text-caption text-on-surface-variant">
              {description}
            </div>
          )}
        </label>
      </div>
    </div>
  );
}
