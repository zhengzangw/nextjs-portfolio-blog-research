"use client";

import { useLocale, useTranslations } from "next-intl";

import { Icons } from "@/components/icons";
import { Link, LOCALE_TO_HREFLANG } from "@/i18n/routing";

interface BlogCardProps {
  slug: string;
  title: string;
  date: string;
  summary?: string;
  locale?: string;
}

export function BlogCard({
  slug,
  title,
  date,
  summary,
  locale,
}: BlogCardProps) {
  const currentLocale = useLocale();
  const t = useTranslations();
  const displayLocale = locale || currentLocale;

  const category = slug.startsWith("proj-")
    ? displayLocale === "zh"
      ? "研究"
      : "Research"
    : slug.startsWith("note-")
      ? displayLocale === "zh"
        ? "笔记"
        : "Notes"
      : displayLocale === "zh"
        ? "文章"
        : "Article";
  return (
    <Link
      href={"/blog/" + slug}
      prefetch={false}
      className="group block border-t py-5 first:border-none first:pt-0 focus-visible:ring-2"
    >
      <div className="text-primary flex items-center gap-3 text-xs font-medium">
        <time dateTime={date}>
          {new Date(date).toLocaleDateString(
            LOCALE_TO_HREFLANG[
              displayLocale as keyof typeof LOCALE_TO_HREFLANG
            ] || "en-US",
            {
              year: "numeric",
              month: "short",
              day: "numeric",
              timeZone: "UTC",
            },
          )}
        </time>
        <span>·</span>
        {category}
      </div>
      <h2 className="group-hover:text-primary mt-2 text-2xl leading-tight font-semibold tracking-tight text-balance group-first:text-3xl sm:group-first:text-4xl">
        {title}
      </h2>
      {summary && (
        <p className="text-muted-foreground mt-2 line-clamp-2 text-sm leading-6">
          {summary}
        </p>
      )}
      <span className="text-primary mt-3 inline-flex items-center gap-1 text-sm group-hover:underline">
        {t("blog.readMore")}
        <Icons.chevronright className="size-4" />
      </span>
    </Link>
  );
}
