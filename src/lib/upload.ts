"use server";

import { writeFile, mkdir } from "fs/promises";
import path from "path";

function makeId(): string {
  return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
}

export async function uploadImage(
  file: File
): Promise<{ url: string } | { error: string }> {
  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const filename = `img-${makeId()}.${ext}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");

    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, filename), buffer);

    return { url: `/uploads/${filename}` };
  } catch {
    return { error: "Upload failed" };
  }
}
