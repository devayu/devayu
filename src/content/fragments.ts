// /∅ (Fragments) copy. Owned by the fragments page. Every visible word of the
// page lives here; the entries themselves come from Notion at build time.
// Voice: first person, Ayush talking to the visitor.

export const fragmentsPage = {
  n: "04",
  title: "Fragments",
  intro:
    "A running pile of notes, quotes, and images I save while reading and building, ~~mostly~~ things I don't want to forget. Newest first.",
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
    state: "Sorting",
    title: "Still organizing this shelf",
    body: "Nothing's up here just yet. I'm going through what I've saved and will start dropping entries in as I clean them up.",
    tags: "Notes, quotes, images",
  },
};

// For the owner (never shown on the page):
export const todo = [
  "Set NOTION_TOKEN and NOTION_DB_ID in the deploy environment; without them /∅ shows its restocking state.",
  "Optional Notion columns the page reads: Name/Title, Quote (or Description/Notes), Date (else the page's created time), Tags (multi-select), and Link (a public URL; private notion.so links are never shown).",
  "Notion-hosted covers expire about an hour after the build. For a static deploy, use external image URLs as covers, or rebuild on a schedule.",
];
