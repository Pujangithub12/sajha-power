"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud, ShieldCheck } from "lucide-react";
import {
  ALLOWED_CONTENT_TYPES,
  MAX_FILE_SIZE,
  type DisclosureCategory,
} from "@/lib/disclosureShared";

// Shown on the public disclosure pages only when an admin session cookie is
// present. Uploads go through the same authenticated route as the admin panel,
// which stores the file in Appwrite and updates the category manifest.
export default function DisclosureAdminUpload({ category }: { category: DisclosureCategory }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!title.trim()) return setError("Please enter a title.");
    if (!file) return setError("Please choose a file.");
    if (!ALLOWED_CONTENT_TYPES[file.type]) {
      return setError("Unsupported file type. Allowed: PDF, DOC, DOCX, JPG, PNG, WEBP.");
    }
    if (file.size > MAX_FILE_SIZE) {
      return setError(`File too large. Maximum size is ${MAX_FILE_SIZE / (1024 * 1024)} MB.`);
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", title.trim());

      const res = await fetch(`/api/admin/disclosure/${category}/upload`, {
        method: "POST",
        body: formData,
      });
      if (res.status === 401) {
        setError("Your admin session has expired. Please sign in again.");
        router.refresh();
        return;
      }
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Failed to upload file.");
        return;
      }

      setSuccess("Uploaded to Appwrite successfully.");
      setTitle("");
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      router.refresh();
    } catch {
      setError("Something went wrong during upload.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="px-6 py-5 border-b border-slate-100 bg-primary-50/40 space-y-4"
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold text-slate-900 flex items-center gap-2">
          <UploadCloud className="w-5 h-5 text-primary-600" /> Upload new document
        </h3>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-primary-700">
          <ShieldCheck className="w-3.5 h-3.5" /> Admin only
        </span>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <input
          type="text"
          placeholder="Document title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:bg-primary-100 file:text-primary-700 file:font-medium focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          PDF, DOC, DOCX, JPG, PNG, WEBP &middot; Max {MAX_FILE_SIZE / (1024 * 1024)} MB
        </p>
        <button
          type="submit"
          disabled={uploading}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-primary text-white rounded-lg text-sm font-semibold shadow hover:shadow-md transition-all disabled:opacity-60"
        >
          <UploadCloud className="w-4 h-4" />
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {success && <p className="text-sm text-emerald-600">{success}</p>}
    </form>
  );
}
