"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Trash2 } from "lucide-react";
import type { DisclosureCategory } from "@/lib/disclosureShared";

// Delete button with an in-page confirmation dialog (instead of window.confirm).
export default function DisclosureDeleteButton({
  category,
  id,
  title,
  onDeleted,
}: {
  category: DisclosureCategory;
  id: string;
  title?: string;
  onDeleted?: (id: string) => void;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !deleting) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, deleting]);

  const handleConfirm = async () => {
    setDeleting(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/disclosure/${category}/${id}`, { method: "DELETE" });
      if (res.status === 401) {
        setError("Your admin session has expired. Please sign in again.");
        router.refresh();
        return;
      }
      if (!res.ok) {
        setError("Failed to delete file. Please try again.");
        return;
      }
      setOpen(false);
      if (onDeleted) onDeleted(id);
      else router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setError("");
          setOpen(true);
        }}
        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 text-sm font-medium transition-colors"
      >
        <Trash2 className="w-4 h-4" /> Delete
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => !deleting && setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={`delete-${id}`}
            className="w-full max-w-sm bg-white rounded-2xl shadow-xl text-left"
          >
            <div className="px-6 pt-6 pb-5 flex gap-4">
              <div className="w-11 h-11 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div className="min-w-0">
                <h3 id={`delete-${id}`} className="font-semibold text-slate-900">
                  Delete this document?
                </h3>
                {title && (
                  <p className="text-sm font-medium text-slate-700 mt-1 break-words">{title}</p>
                )}
                <p className="text-sm text-slate-500 mt-1.5">
                  It will be permanently removed from the website and storage. This cannot be undone.
                </p>
                {error && <p className="text-sm text-red-600 mt-3">{error}</p>}
              </div>
            </div>
            <div className="flex justify-end gap-2 px-6 py-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl">
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={deleting}
                autoFocus
                className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 text-sm font-medium disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                disabled={deleting}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold shadow transition-colors disabled:opacity-60"
              >
                <Trash2 className="w-4 h-4" />
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
