"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { type TOCItem } from "@/lib/toc";
import { cn } from "@/lib/utils";

interface TableOfContentsProps {
  tocItems: TOCItem[];
  className?: string;
  hideTitle?: boolean;
  onItemClick?: () => void;
}

export function TableOfContents({
  tocItems,
  className,
  hideTitle = false,
  onItemClick,
}: TableOfContentsProps) {
  const toc = tocItems;
  const [active, setActive] = useState("");
  useEffect(() => {
    const headings = toc
      .map((item) => document.getElementById(item.id))
      .filter((element) => element !== null);
    const update = () => {
      let current = "";
      for (const element of headings) {
        if (element.getBoundingClientRect().top > 125) break;
        current = element.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [toc]);
  const t = useTranslations();
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    onItemClick?.();
  };

  const tocContent = (
    <>
      {!hideTitle ? (
        <div className="mb-4">
          <h3 className="text-foreground/90 text-sm font-medium tracking-wide">
            {t("blog.toc.title")}
          </h3>
        </div>
      ) : null}
      {toc.length === 0 ? (
        <div className="text-muted-foreground/70 py-8 text-center text-sm">
          <p>{t("blog.toc.empty")}</p>
        </div>
      ) : (
        <>
          <nav aria-label={t("blog.toc.title")} className="space-y-0.5">
            {toc.map((item) => (
              <Link
                key={item.id}
                aria-current={active === item.id ? "location" : undefined}
                href={`#${item.id}`}
                onClick={onItemClick}
                className={cn(
                  "focus-visible:ring-ring aria-[current]:bg-primary/10 aria-[current]:text-primary block w-full rounded-lg text-left text-sm transition-colors duration-200 focus-visible:ring-2 focus-visible:outline-none aria-[current]:font-semibold",
                  "hover:bg-muted/50 -mx-3 -my-0.5 rounded-lg px-3 py-2",
                  "text-muted-foreground hover:text-foreground/80",
                  {
                    "pl-3": item.level === 1,
                    "pl-6": item.level === 2,
                    "pl-9": item.level === 3,
                    "pl-12": item.level === 4,
                    "pl-15": item.level === 5,
                    "pl-18": item.level === 6,
                  },
                )}
              >
                <span className="block truncate leading-relaxed">
                  {item.text}
                </span>
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleBackToTop}
            className="text-muted-foreground hover:text-foreground/90 hover:bg-muted/50 focus-visible:ring-ring mt-4 w-full rounded-lg px-3 py-2 text-left text-sm transition-colors duration-200 focus-visible:ring-2 focus-visible:outline-none"
          >
            {t("blog.toc.backToTop")}
          </button>
        </>
      )}
    </>
  );

  if (hideTitle) {
    return <div className={cn("w-full", className)}>{tocContent}</div>;
  }

  return (
    <div className={cn("w-62", className)}>
      <div className="toc-scroll-hidden border-border/50 bg-background/80 max-h-[calc(100vh-14rem)] overflow-y-auto rounded-xl border p-5 shadow-2xl shadow-black/5 backdrop-blur-xl dark:shadow-black/20">
        {tocContent}
      </div>
    </div>
  );
}
