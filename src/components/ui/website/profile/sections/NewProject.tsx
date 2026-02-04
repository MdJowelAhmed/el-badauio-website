"use client";

import { useCreateNewProjectMutation } from "@/redux/apiSlices/projectSlice";
import { useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { Upload, X } from "lucide-react";

export default function NewProject() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [createNewProject, { isLoading }] = useCreateNewProjectMutation();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (selectedFile) {
      data.set("image", selectedFile);
    }

    createNewProject(data)
      .unwrap()
      .then((res: any) => {
        toast.success(res?.message || "Project created successfully");
        form.reset();
        if (preview) URL.revokeObjectURL(preview);
        setPreview(null);
        setSelectedFile(null);
      })
      .catch((err: any) => {
        const msg = err?.data?.message || "Failed to create project";
        toast.error(msg);
      });
  };

  const baseInput =
    "w-full bg-transparent border-b border-yellow-300 py-2 outline-none focus:border-yellow-400";
  const labelText = "text-xs text-gray-500 mb-2";

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Create New Project
      </h1>

      <form
        ref={formRef}
        onSubmit={onSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {/* Description */}
        <div className="md:col-span-2">
          <p className={labelText}>Description</p>
          <textarea
            name="description"
            className={`${baseInput} resize-y min-h-24`}
            placeholder="Write a short project description"
            rows={4}
          />
        </div>

        {/* Address, City, Postal Code - in one row */}
        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className={labelText}>Address</p>
            <input
              name="address"
              className={baseInput}
              placeholder="e.g., 1/2 road"
              type="text"
            />
          </div>
          <div>
            <p className={labelText}>City</p>
            <input
              name="city"
              className={baseInput}
              placeholder="e.g., dhaka"
              type="text"
            />
          </div>
          <div>
            <p className={labelText}>Postal Code</p>
            <input
              name="postalCode"
              className={baseInput}
              placeholder="e.g., 1000"
              type="text"
            />
          </div>
        </div>

        {/* Image */}
        <div className="md:col-span-2">
          <p className={labelText}>Image</p>
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              const file = e.dataTransfer.files?.[0];
              if (!file) return;
              const url = URL.createObjectURL(file);
              if (preview) URL.revokeObjectURL(preview);
              setPreview(url);
              setSelectedFile(file);
            }}
            className={`relative rounded-2xl border-2 border-dashed ${
              dragActive
                ? "border-blue-500 bg-blue-50"
                : "border-gray-300 bg-gray-50"
            } p-6 flex items-center justify-center text-center`}
          >
            <input
              ref={fileInputRef}
              name="image"
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const url = URL.createObjectURL(file);
                if (preview) URL.revokeObjectURL(preview);
                setPreview(url);
                setSelectedFile(file);
              }}
            />

            {preview ? (
              <div className="flex items-center gap-4">
                <img
                  src={preview}
                  alt="Preview"
                  className="h-24 w-24 rounded-xl object-cover ring-1 ring-black/10"
                />
                <div className="space-x-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white text-gray-700 hover:bg-gray-100 ring-1 ring-gray-200"
                  >
                    <Upload className="h-4 w-4" /> Change
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (preview) URL.revokeObjectURL(preview);
                      setPreview(null);
                      setSelectedFile(null);
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 ring-1 ring-red-200"
                  >
                    <X className="h-4 w-4" /> Remove
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full"
              >
                <div className="flex flex-col items-center justify-center text-gray-600">
                  <div className="h-12 w-12 rounded-full bg-white ring-1 ring-gray-200 flex items-center justify-center mb-3">
                    <Upload className="h-6 w-6" />
                  </div>
                  <div className="text-sm font-medium">Click to upload</div>
                  <div className="text-xs text-gray-500">or drag and drop</div>
                  <div className="mt-2 text-[11px] text-gray-400">
                    PNG, JPG up to 5MB
                  </div>
                </div>
              </button>
            )}
          </div>
        </div>

        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-3 bg-[#F22542] text-white rounded-lg font-medium hover:shadow-lg transition-shadow disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? "Creating..." : "Create Project"}
          </button>
        </div>
      </form>
    </div>
  );
}
