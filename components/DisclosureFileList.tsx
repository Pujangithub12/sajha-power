import { FileText, Image as ImageIcon, Download, Calendar, FileQuestion, FolderOpen } from "lucide-react";
import DisclosureEditButton from "@/components/DisclosureEditButton";
import DisclosureDeleteButton from "@/components/DisclosureDeleteButton";
import type { DisclosureCategory, DisclosureFile } from "@/lib/appwrite";

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function fileIcon(contentType: string) {
  if (contentType.startsWith("image/")) return ImageIcon;
  if (contentType === "application/pdf") return FileText;
  if (contentType.includes("word")) return FileText;
  return FileQuestion;
}

function fileType(file: DisclosureFile): string {
  const ext = file.originalName.split(".").pop();
  return ext && ext !== file.originalName ? ext.toUpperCase() : "FILE";
}

export default function DisclosureFileList({
  category,
  files,
  isAdmin = false,
}: {
  category: DisclosureCategory;
  files: DisclosureFile[];
  isAdmin?: boolean;
}) {
  if (files.length === 0) {
    return (
      <div className="text-center px-6 py-20">
        <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center mx-auto mb-4">
          <FolderOpen className="w-8 h-8 text-primary-400" />
        </div>
        <p className="text-slate-700 font-semibold">No documents available yet</p>
        <p className="text-slate-500 text-sm mt-1">Published documents will appear here.</p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-slate-100">
      {files.map((file) => {
        const Icon = fileIcon(file.contentType);
        return (
          <li
            key={file.id}
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5 hover:bg-primary-50/50 transition-colors"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="relative w-12 h-12 rounded-xl bg-primary-50 border border-primary-100 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-100 transition-colors">
                <Icon className="w-6 h-6 text-primary-600" />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-slate-900 group-hover:text-primary-700 transition-colors break-words">
                  {file.title}
                </h3>
                <p className="text-sm text-slate-500 truncate mt-0.5" title={file.originalName}>
                  {file.originalName}
                </p>
                <p className="text-xs text-slate-500 flex items-center gap-x-2 gap-y-1 mt-1.5 flex-wrap">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {formatDate(file.uploadedAt)}
                  </span>
                  <span className="text-slate-300">&bull;</span>
                  <span>{formatSize(file.size)}</span>
                  <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold tracking-wide">
                    {fileType(file)}
                  </span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
            <a
              href={`/api/disclosure/download?category=${category}&id=${file.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-primary-200 text-primary-700 text-sm font-semibold hover:bg-gradient-primary hover:text-white hover:border-transparent hover:shadow transition-all shrink-0"
            >
              <Download className="w-4 h-4" /> Download
            </a>
            {isAdmin && (
              <>
                <DisclosureEditButton category={category} file={file} />
                <DisclosureDeleteButton category={category} id={file.id} title={file.title} />
              </>
            )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
