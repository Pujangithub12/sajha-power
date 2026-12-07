import { NextRequest, NextResponse } from "next/server";
import { isAuthenticatedRequest } from "@/lib/adminAuth";
import {
  deleteDocument,
  getManifest,
  isDisclosureCategory,
  removeManifestEntry,
  renameDocument,
  updateManifestEntry,
} from "@/lib/appwrite";

function extensionOf(name: string): string {
  const dot = name.lastIndexOf(".");
  return dot > 0 ? name.slice(dot) : "";
}

// Cleans an admin-supplied filename and keeps the original extension so the
// file type (and its download content type) can't be changed by a rename.
function normalizeFilename(input: string, originalName: string): string | null {
  const ext = extensionOf(originalName);
  let base = input.trim().replace(/[\\/:*?"<>|\x00-\x1f]/g, "").trim();
  if (ext && base.toLowerCase().endsWith(ext.toLowerCase())) {
    base = base.slice(0, -ext.length).trim();
  }
  if (!base) return null;
  const name = `${base}${ext}`;
  return name.length > 255 ? null : name;
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ category: string; id: string }> }
) {
  if (!isAuthenticatedRequest(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { category, id } = await params;
  if (!isDisclosureCategory(category)) {
    return NextResponse.json({ error: "Unknown category." }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const filenameInput = typeof body?.filename === "string" ? body.filename : "";
  if (!title || title.length > 300) {
    return NextResponse.json({ error: "Please enter a valid title." }, { status: 400 });
  }

  const existing = (await getManifest(category)).find((f) => f.id === id);
  if (!existing) {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }

  const originalName = normalizeFilename(filenameInput || existing.originalName, existing.originalName);
  if (!originalName) {
    return NextResponse.json({ error: "Please enter a valid filename." }, { status: 400 });
  }

  if (originalName !== existing.originalName) {
    await renameDocument(id, originalName);
  }
  const updated = await updateManifestEntry(category, id, { title, originalName });
  if (!updated) {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }

  return NextResponse.json({ file: updated });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ category: string; id: string }> }
) {
  if (!isAuthenticatedRequest(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { category, id } = await params;
  if (!isDisclosureCategory(category)) {
    return NextResponse.json({ error: "Unknown category." }, { status: 404 });
  }

  const removed = await removeManifestEntry(category, id);
  if (!removed) {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }

  await deleteDocument(removed.id);

  return NextResponse.json({ ok: true });
}
