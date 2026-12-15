"use client";

import { useLocale } from "next-intl";

import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "@/i18n/routing";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  disabled?: boolean;
}

export function LanguageToggle({ disabled = false }: LanguageToggleProps) {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();

  // Check if current locale is Chinese
  const isChinese = locale === "zh";

  const handleLanguageToggle = (e: React.MouseEvent) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    e.preventDefault();

    if (typeof window !== "undefined") {
      const scrollPosition = window.scrollY || window.pageYOffset;
      const scrollKey = `scroll-${pathname}`;
      sessionStorage.setItem(scrollKey, scrollPosition.toString());
    }

    const targetLocale = isChinese ? "en" : "zh";
    router.replace(pathname, { locale: targetLocale });
  };

  // Determine display text based on current locale
  // When disabled, always show "EN"
  const displayText = disabled ? "EN" : isChinese ? "中" : "EN";

  return (
    <Button
      variant="ghost"
      type="button"
      size="icon"
      className={cn(
        "size-11 min-h-11 min-w-11 px-2 transition-opacity duration-200 hover:bg-transparent hover:opacity-70 md:size-12",
        disabled && "cursor-not-allowed opacity-50",
      )}
      onClick={handleLanguageToggle}
      aria-label={
        displayText + (isChinese ? " · 切换到英文" : " · Switch to Chinese")
      }
      disabled={disabled}
    >
      <span className="text-sm font-medium">{displayText}</span>
    </Button>
  );
}
