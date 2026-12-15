export interface TOCItem {
  id: string;
  text: string;
  level: number;
}

export function extractTOCItems(content: string): TOCItem[] {
  const headingPattern =
    /<h([1-6])[^>]*\sid=(["'])([^"']+)\2[^>]*>([\s\S]*?)<\/h\1>/gi;
  const tagPattern = /<[^>]+>/g;
  const items: TOCItem[] = [];

  for (const match of content.matchAll(headingPattern)) {
    const level = parseInt(match[1], 10);
    const id = match[3];
    const text = match[4].replace(tagPattern, "").trim();

    if (!text) {
      continue;
    }

    items.push({ id, text, level });
  }

  return items;
}
