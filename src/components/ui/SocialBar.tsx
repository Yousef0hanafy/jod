import { SettingsData } from "@/types";
import { getDictionary } from "@/lib/i18n";

export default function SocialBar({
  facebook,
  instagram,
  tiktok,
  phone,
  dict,
  compact = false,
}: {
  facebook?: string;
  instagram?: string;
  tiktok?: string;
  phone?: string;
  dict: ReturnType<typeof getDictionary>;
  compact?: boolean;
}) {
  const iconClass = "w-5 h-5 text-gold-light hover:text-gold transition-colors";

  if (!facebook && !instagram && !tiktok && !phone) return null;

  return (
    <div className={`flex items-center ${compact ? "gap-2" : "gap-3"}`}>
      {phone && (
        <a
          href={`tel:${phone}`}
          className={iconClass}
          aria-label="Phone"
          title="Call us"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
          </svg>
        </a>
      )}
      {instagram && (
        <a
          href={instagram.startsWith("http") ? instagram : `https://instagram.com/${instagram}`}
          target="_blank"
          rel="noopener noreferrer"
          className={iconClass}
          aria-label="Instagram"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="17.5" cy="6.5" r="1.5" />
          </svg>
        </a>
      )}
      {tiktok && (
        <a
          href={tiktok.startsWith("http") ? tiktok : `https://tiktok.com/@${tiktok}`}
          target="_blank"
          rel="noopener noreferrer"
          className={iconClass}
          aria-label="TikTok"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <path d="M9 12a4 4 0 104 4V4a5 5 0 005 5" />
          </svg>
        </a>
      )}
      {facebook && (
        <a
          href={facebook.startsWith("http") ? facebook : `https://facebook.com/${facebook}`}
          target="_blank"
          rel="noopener noreferrer"
          className={iconClass}
          aria-label="Facebook"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
            <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
          </svg>
        </a>
      )}
    </div>
  );
}
