"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { List, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { TOCItem } from "@/lib/toc";

import { TableOfContents } from "./table-of-contents";

export function MobileTOC({ tocItems }: { tocItems: TOCItem[] }) {
  const [open, setOpen] = useState(false);
  const t = useTranslations("blog.toc");
  if (!tocItems.length) return null;
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button
          aria-label={t("toggle")}
          variant="outline"
          className="fixed right-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-40 size-12 rounded-full shadow-md md:bottom-6 xl:hidden"
        >
          <List aria-hidden="true" />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" />
        <Dialog.Content
          aria-describedby={undefined}
          className="bg-background fixed inset-y-0 right-0 z-[60] flex w-80 max-w-[90vw] flex-col shadow-xl"
        >
          <div className="flex items-center justify-between border-b px-5 py-3">
            <Dialog.Title className="font-semibold">{t("title")}</Dialog.Title>
            <Dialog.Close asChild>
              <Button
                variant="ghost"
                className="size-11"
                aria-label={t("close")}
              >
                <X aria-hidden="true" />
              </Button>
            </Dialog.Close>
          </div>
          <div className="overflow-y-auto overscroll-contain p-6">
            <TableOfContents
              tocItems={tocItems}
              hideTitle
              onItemClick={() => setOpen(false)}
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
