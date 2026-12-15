import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { MobileTOC } from "@/components/blog/toc/mobile-toc";
import { TableOfContents } from "@/components/blog/toc/table-of-contents";
import type { Locale } from "@/i18n/routing";
import { LOCALES, routing } from "@/i18n/routing";
import { getAvailableLocales, getPost } from "@/lib/blog";
import { generateBlogPostingJsonLd } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import { extractTOCItems } from "@/lib/toc";
import { jsonldScript } from "@/lib/utils";

export async function generateMetadata(props: {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}): Promise<Metadata | undefined> {
  const params = await props.params;
  const locale = (params.locale || routing.defaultLocale) as Locale;
  const [post, availableLocales] = await Promise.all([
    getPost(params.slug, locale),
    getAvailableLocales(params.slug, LOCALES),
  ]);

  if (!post) {
    return undefined;
  }

  const { title, date: publishedTime, summary: description } = post.metadata;

  const blogPath = `/blog/${post.slug}`;

  const baseMetadata = await constructMetadata({
    title,
    description,
    path: blogPath,
    locale,
    availableLocales,
  });

  return {
    ...baseMetadata,
    openGraph: {
      ...baseMetadata.openGraph,
      type: "article",
      publishedTime,
    },
  };
}

export default async function BlogLayout(props: {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}) {
  const params = await props.params;
  const locale = params.locale || routing.defaultLocale;
  const post = await getPost(params.slug, locale);

  if (!post) {
    notFound();
  }

  const tocItems = extractTOCItems(post.source);
  const blogPostingJsonLd = await generateBlogPostingJsonLd(post);

  return (
    <main
      id="blog"
      className="pt-16 pb-12 sm:pt-24 sm:pb-14 md:pt-32 md:pb-16 lg:pt-36 xl:pt-40"
    >
      {jsonldScript(blogPostingJsonLd)}

      {/* Desktop Table of Contents - Fixed on the left side */}
      <div className="fixed top-32 left-6 z-10 hidden xl:block">
        <TableOfContents tocItems={tocItems} />
      </div>

      {/* Mobile Table of Contents */}
      <MobileTOC tocItems={tocItems} />

      {props.children}
    </main>
  );
}
