"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import type { DisclosureCategory } from "@/lib/disclosureShared";

export default function DisclosureDeleteButton({
  category,
  id,
}: {
  category: DisclosureCategory;
  id: string;
}) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Delete this file? This cannot be undone.")) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/disclosure/${category}/${id}`, { method: "DELETE" });
      if (!res.ok && res.status !== 401) alert("Failed to delete file.");
      router.refresh();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={deleting}
      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 text-sm font-medium transition-colors disabled:opacity-60"
    >
      <Trash2 className="w-4 h-4" />
      {deleting ? "Deleting..." : "Delete"}
    </button>
  );
}
