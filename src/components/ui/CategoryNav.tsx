"use client";

import { CategoryWithProducts } from "@/types";
import { getDictionary, Lang } from "@/lib/i18n";
import { useRef, useEffect, useState } from "react";

export default function CategoryNav({
  categories,
  selectedId,
  lang,
  dict,
  onSelect,
}: {
  categories: CategoryWithProducts[];
  selectedId: number | null;
  lang: Lang;
  dict: ReturnType<typeof getDictionary>;
  onSelect: (id: number | null) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll, { passive: true });
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (el) {
        el.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
      }
    };
  }, [categories]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -200 : 200, behavior: "smooth" });
  };

  const isRtl = lang === "ar";

  return (
    <div className="sticky top-0 z-30 -mx-4 bg-cream/95 px-4 py-3 backdrop-blur-md sm:mx-0 sm:px-0">
      <div className="relative mx-auto max-w-6xl">
        {/* Left fade */}
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute -left-1 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white p-1 shadow-md ring-1 ring-cream-dark transition hover:shadow-lg sm:block"
            aria-label="Scroll left"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={isRtl ? "rotate-180" : ""}>
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        )}

        {/* Scrollable categories */}
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto scrollbar-hide scroll-smooth py-1 sm:px-8"
        >
          {/* "All" button */}
          <button
            onClick={() => onSelect(null)}
            className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-all ${
              selectedId === null
                ? "bg-gold text-white shadow-md shadow-gold/20"
                : "bg-white text-charcoal-light ring-1 ring-cream-dark hover:ring-gold/30"
            }`}
          >
            {dict.nav.all}
          </button>

          {categories.map((cat) => {
            const isSelected = selectedId === cat.id;
            const label = isRtl ? cat.nameAr : cat.nameEn;
            return (
              <button
                key={cat.id}
                onClick={() => onSelect(cat.id)}
                className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  isSelected
                    ? "bg-gold text-white shadow-md shadow-gold/20"
                    : "bg-white text-charcoal-light ring-1 ring-cream-dark hover:ring-gold/30"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Right fade */}
        {canScrollRight && (
          <button
            onClick={() => scroll("right")}
            className="absolute -right-1 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-white p-1 shadow-md ring-1 ring-cream-dark transition hover:shadow-lg sm:block"
            aria-label="Scroll right"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={isRtl ? "rotate-180" : ""}>
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
