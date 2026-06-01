"use server";

import { put } from "@vercel/blob";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export async function uploadImage(formData: FormData): Promise<{ url: string } | { error: string }> {
  try {
    const file = formData.get("file") as File;
    if (!file || !(file instanceof File)) {
      return { error: "No file provided" };
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return { error: "Invalid file type. Use JPEG, PNG, WebP, or SVG." };
    }

    if (file.size > MAX_SIZE) {
      return { error: "File too large. Max 5MB." };
    }

    const blob = await put(`jod-menu/${Date.now()}-${file.name}`, file, {
      access: "public",
      addRandomSuffix: true,
    });

    return { url: blob.url };
  } catch (e) {
    console.error("Upload error:", e);
    return { error: "Upload failed" };
  }
}
