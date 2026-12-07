"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, X } from "lucide-react";
import type { DisclosureCategory, DisclosureFile } from "@/lib/disclosureShared";

function splitName(name: string): { base: string; ext: string } {
  const dot = name.lastIndexOf(".");
  return dot > 0 ? { base: name.slice(0, dot), ext: name.slice(dot) } : { base: name, ext: "" };
}

// Edit a disclosure document's title and filename. The extension is kept
// fixed so the file type can't change; the server enforces this too.
export default function DisclosureEditButton({
  category,
  file,
  onSaved,
}: {
  category: DisclosureCategory;
  file: DisclosureFile;
  onSaved?: (file: DisclosureFile) => void;
}) {
  const router = useRouter();
  const { base, ext } = splitName(file.originalName);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(file.title);
  const [filename, setFilename] = useState(base);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const openDialog = () => {
    setTitle(file.title);
    setFilename(base);
    setError("");
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!title.trim()) return setError("Please enter a title.");
    if (!filename.trim()) return setError("Please enter a filename.");

    setSaving(true);
    try {
      const res = await fetch(`/api/admin/disclosure/${category}/${file.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), filename: `${filename.trim()}${ext}` }),
      });
      if (res.status === 401) {
        setError("Your admin session has expired. Please sign in again.");
        router.refresh();
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Failed to save changes.");
        return;
      }
      setOpen(false);
      if (onSaved) onSaved(data.file);
      else router.refresh();
    } catch {
      setError("Something went wrong while saving.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-primary-700 text-sm font-medium transition-colors"
      >
        <Pencil className="w-4 h-4" /> Edit
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => !saving && setOpen(false)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-2xl shadow-xl text-left"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`edit-${file.id}`}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 id={`edit-${file.id}`} className="font-semibold text-slate-900 flex items-center gap-2">
                <Pencil className="w-4 h-4 text-primary-600" /> Edit document
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={saving}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-4">
              <label className="block">
                <span className="block text-sm font-medium text-slate-700 mb-1.5">Title</span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  autoFocus
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </label>
              <label className="block">
                <span className="block text-sm font-medium text-slate-700 mb-1.5">Filename</span>
                <div className="flex rounded-xl border border-slate-200 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-transparent overflow-hidden">
                  <input
                    type="text"
                    value={filename}
                    onChange={(e) => setFilename(e.target.value)}
                    className="flex-1 min-w-0 px-4 py-2.5 text-slate-900 text-sm focus:outline-none"
                  />
                  {ext && (
                    <span className="px-3 flex items-center bg-slate-50 border-l border-slate-200 text-sm text-slate-500">
                      {ext}
                    </span>
                  )}
                </div>
                <span className="block text-xs text-slate-400 mt-1.5">
                  This is the name visitors get when they download the file.
                </span>
              </label>
              {error && <p className="text-sm text-red-600">{error}</p>}
            </div>

            <div className="flex justify-end gap-2 px-6 py-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl">
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={saving}
                className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-lg bg-gradient-primary text-white text-sm font-semibold shadow hover:shadow-md transition-all disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save changes"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
