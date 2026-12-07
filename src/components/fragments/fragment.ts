import type { TransformedNotionItem } from "@/types";

// One entry of the file, reduced from a loose Notion row to what the table
// prints. Pure: safe to import from client and server components.
export type Fragment = {
  id: string;
  date: string; // ISO date (yyyy-mm-dd or full timestamp)
  title: string | null;
  quote: string | null; // printed as a quotation
  note: string | null; // printed as a plain description
  by: string | null;
  tags: string[];
  cover: string | null;
  href: string | null; // public link only
};

const str = (item: TransformedNotionItem, keys: string[]) => {
  for (const k of keys) {
    const v = item[k];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return null;
};

const list = (item: TransformedNotionItem, keys: string[]) => {
  for (const k of keys) {
    const v = item[k];
    if (Array.isArray(v) && v.length && v.every((x) => typeof x === "string")) return v as string[];
    if (typeof v === "string" && v.trim()) return [v.trim()];
  }
  return [];
};

// Never link a private Notion page. Public notion.site pages and any other
// https address are fine.
const publicUrl = (value: string | null) => {
  if (!value) return null;
  try {
    const u = new URL(value);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    const host = u.hostname.toLowerCase();
    if (host === "notion.so" || host.endsWith(".notion.so")) return null;
    return u.toString();
  } catch {
    return null;
  }
};

export function toFragment(item: TransformedNotionItem): Fragment {
  const date = str(item, ["date", "published", "added", "logged", "created"]) ?? item.created_time;
  const link = str(item, ["link", "public_url", "source_url", "website", "prop_url"]);
  const source = str(item, ["source"]);
  return {
    id: item.id,
    date,
    title: str(item, ["name", "title", "heading", "subject"]),
    quote: str(item, ["quote", "quotation", "excerpt"]),
    note: str(item, ["description", "content", "summary", "notes", "note", "text"]),
    by: str(item, ["author", "by", "from"]) ?? (source && !publicUrl(source) ? source : null),
    tags: list(item, ["tags", "tag", "category", "categories", "type", "kind"]),
    cover: item.cover?.url ?? null,
    href: publicUrl(link) ?? publicUrl(source),
  };
}

export function byNewest(a: Fragment, b: Fragment) {
  return Date.parse(b.date) - Date.parse(a.date);
}

// Dates print the same on the server and in the browser: fixed locale and zone.
const fmt = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});
export function printDate(iso: string) {
  const t = Date.parse(iso.length === 10 ? `${iso}T12:00:00+05:30` : iso);
  return Number.isNaN(t) ? iso : fmt.format(t);
}
