import { Client } from "@notionhq/client";
import {
  NotionFile,
  NotionPage,
  NotionProperty,
  NotionRichText,
  TransformedNotionItem,
} from "@/types";

// Initialize Notion client
export const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

// Helper function to extract plain text from rich text
export const getPlainText = (richText: NotionRichText[]): string => {
  return richText?.map((text) => text.plain_text).join("") || "";
};

// Helper function to get property value
export const getPropertyValue = (
  properties: Record<string, NotionProperty>,
  propertyName: string
): string | number | boolean | string[] | NotionFile[] | null | undefined => {
  const property = properties[propertyName];

  if (!property) return null;

  switch (property.type) {
    case "title":
      return property.title ? getPlainText(property.title) : null;
    case "rich_text":
      return property.rich_text ? getPlainText(property.rich_text) : null;
    case "select":
      return property.select?.name || null;
    case "multi_select":
      return property.multi_select?.map((item) => item.name) || [];
    case "date":
      return property.date?.start || null;
    case "checkbox":
      return property.checkbox ?? false;
    case "number":
      return property.number ?? null;
    case "url":
      return property.url ?? null;
    case "files":
      return property.files || [];
    default:
      return null;
  }
};

// Keys the page itself owns. A database property with the same name (a "URL"
// column, say) is stored as prop_<key> so it never overwrites the private
// notion.so page url.
const RESERVED = new Set(["id", "created_time", "last_edited_time", "url", "cover", "icon"]);

// Fetches every page in the fragments database (all result pages, newest
// first), flattened into plain values.
export const getFragments = async (): Promise<TransformedNotionItem[]> => {
  const databaseId = process.env.NOTION_DB_ID;
  if (!process.env.NOTION_TOKEN || !databaseId) {
    throw new Error("NOTION_TOKEN / NOTION_DB_ID are not configured");
  }

  const pages: NotionPage[] = [];
  let cursor: string | undefined;
  do {
    const response = await notion.databases.query({
      database_id: databaseId,
      start_cursor: cursor,
      page_size: 100,
      sorts: [{ timestamp: "created_time", direction: "descending" }],
    });
    for (const page of response.results) {
      if ("properties" in page) pages.push(page as unknown as NotionPage);
    }
    cursor = response.has_more ? (response.next_cursor ?? undefined) : undefined;
  } while (cursor);

  return pages.map((notionPage) => {
    const properties = notionPage.properties;

    const transformed: TransformedNotionItem = {
      id: notionPage.id,
      created_time: notionPage.created_time,
      last_edited_time: notionPage.last_edited_time,
      url: notionPage.url,
    };

    if (notionPage.cover) {
      const cover = notionPage.cover as unknown as {
        type: "file" | "external";
        url?: string;
        file?: { url: string; expiry_time?: string };
        external?: { url: string };
      };
      const url = cover.url ?? cover.file?.url ?? cover.external?.url;
      if (url) {
        transformed.cover = {
          type: cover.type,
          url,
          expiry_time: cover.file?.expiry_time ?? null,
        };
      }
    }

    if (notionPage.icon) {
      transformed.icon = {
        type: notionPage.icon.type,
        url: notionPage.icon.url,
      };
    }

    Object.keys(properties).forEach((propertyName) => {
      const key = propertyName.toLowerCase().trim().replace(/\s+/g, "_");
      transformed[RESERVED.has(key) ? `prop_${key}` : key] = getPropertyValue(properties, propertyName);
    });

    return transformed;
  });
};
