// /∅ (Fragments) copy. Owned by the fragments page. Every visible word of the
// page lives here; the entries themselves come from Notion at build time.
// Voice: first person, Ayush talking to the visitor.

export const fragmentsPage = {
  n: "04",
  title: "Fragments",
  intro:
    "Notes, quotes and images I keep while I read and build. Newest first.",
  heading: "The file",
  columns: {
    no: "No.",
    date: "Logged",
    fragment: "Fragment",
    tags: "Filed under",
  },
  count: (n: number) => (n === 1 ? "1 entry, newest first" : `${n} entries, newest first`),
  untitled: "Untitled",
  untagged: "Unfiled",
  open: "Open the source",
  opensNewTab: "(opens in a new tab)",
  empty: {
    no: "00",
    state: "Restocking",
    title: "The shelf is being restocked",
    body: "Nothing is on it right now. I'm sorting what I've collected, and new entries will appear here as I add them.",
    tags: "Notes, quotes, images",
  },
};

// For the owner (never shown on the page):
export const todo = [
  "Set NOTION_TOKEN and NOTION_DB_ID in the deploy environment; without them /∅ shows its restocking state.",
  "Optional Notion columns the page reads: Name/Title, Quote (or Description/Notes), Date (else the page's created time), Tags (multi-select), and Link (a public URL; private notion.so links are never shown).",
  "Notion-hosted covers expire about an hour after the build. For a static deploy, use external image URLs as covers, or rebuild on a schedule.",
];
