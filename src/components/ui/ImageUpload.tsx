"use client";

import { useState, useRef } from "react";
import { uploadImage } from "@/lib/upload";
import { getDictionary, Lang } from "@/lib/i18n";
import Image from "next/image";

export default function ImageUpload({
  currentUrl,
  lang,
  dict,
  onUploaded,
}: {
  currentUrl?: string;
  lang: Lang;
  dict: ReturnType<typeof getDictionary>;
  onUploaded: (url: string) => void;
}) {
  const [preview, setPreview] = useState(currentUrl || "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleUpload() {
    const file = fileRef.current?.files?.[0];
    if (!file) return;

    // Show local preview immediately
    setPreview(URL.createObjectURL(file));
    setUploading(true);
    setError("");

    const fd = new FormData();
    fd.append("file", file);
    const result = await uploadImage(fd);

    if ("url" in result) {
      setPreview(result.url);
      onUploaded(result.url);
    } else {
      setError(result.error);
    }
    setUploading(false);
  }

  return (
    <div>
      {/* Preview */}
      {preview ? (
        <div className="relative mb-3 aspect-[16/9] w-full overflow-hidden rounded-lg bg-cream-dark sm:max-w-xs">
          <Image
            src={preview}
            alt="Preview"
            fill
            className="object-cover"
            sizes="300px"
          />
          <button
            type="button"
            onClick={() => { setPreview(""); onUploaded(""); }}
            className="absolute right-2 top-2 rounded-full bg-charcoal/60 p-1 text-white hover:bg-charcoal/80"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      ) : (
        <div className="mb-3 flex aspect-[16/9] w-full items-center justify-center rounded-lg border-2 border-dashed border-cream-dark bg-cream sm:max-w-xs">
          <span className="text-3xl opacity-20">🖼️</span>
        </div>
      )}

      {/* Upload controls */}
      <div className="flex items-center gap-3 flex-wrap">
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/svg+xml"
          onChange={handleUpload}
          className="text-sm text-charcoal-light file:mr-3 file:rounded-lg file:border-0 file:bg-gold/10 file:px-4 file:py-2 file:text-sm file:font-medium file:text-gold hover:file:bg-gold/20"
        />
        {uploading && (
          <span className="text-sm text-gold animate-pulse">
            {lang === "ar" ? "جاري الرفع..." : "Uploading..."}
          </span>
        )}
        {error && <span className="text-sm text-red-500">{error}</span>}
      </div>

      {/* URL input as fallback */}
      <div className="mt-2">
        <label className="mb-1 block text-xs text-charcoal-light/50">
          {lang === "ar" ? "أو الصق رابط الصورة" : "Or paste image URL"}
        </label>
        <input
          type="url"
          value={preview}
          onChange={(e) => { setPreview(e.target.value); onUploaded(e.target.value); }}
          placeholder="https://..."
          className="w-full rounded-lg border border-cream-dark bg-cream px-3 py-2 text-sm text-charcoal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 sm:max-w-xs"
        />
      </div>
    </div>
  );
}
