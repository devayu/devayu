export interface Project {
  /** Also the URL slug: /work/<id>. */
  id: string;
  title: string;
  /** One line, used in tables and metadata. */
  description: string;
  /** What it is, as a short kind label ("Accessibility SaaS"). */
  kind: string;
  /** Longer record lines, from the résumé or the project's own data. */
  record: string[];
  techStack: string[];
  githubLink?: string;
  liveLink?: string;
  featured?: boolean;
  year: string;
  status: "completed" | "in-progress" | "planned";
  /** Who it was for. */
  context: "side project" | "client work" | "exploration";
  /** Made through my studio, Offspace. Left off for anything that came before it. */
  studio?: true;
  /** Where it sits in the work table: end-to-end products, sites for clients, or the lab. */
  category: "product" | "client" | "lab";
  /** A design exploration explains itself in its own language, so its row opens it there
   *  (the room's making-of, or the prototype) instead of a /work/<id> page. */
  href?: string;
  /** Screenshots of the live project, served from /public/work. Absent when none exist. */
  images?: { desktop: string; mobile?: string; alt: string };
}

/** A drawing of one thing I built: which drawing, a short name, one line (its numbers in **double
 *  asterisks**, so they're highlighted where they're explained). */
export interface WorkShow {
  drawing: "fraud" | "permissions" | "booking" | "services" | "review" | "jobs" | "merge";
  title: string;
  line: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  /** "Oct 2025" */
  from: string;
  /** null while current. */
  to: string | null;
  place?: string;
  /** A short aside printed after the role on the job tables ("acquired by agilon Health, Mar 2023"). */
  note?: string;
  /** One line for tables. */
  summary: string;
  /** Wrap a phrase in **double asterisks** to highlight it. A line can carry a short topic name,
   *  shown beside it when the full record is opened. */
  description: (string | { topic: string; text: string })[];
  /** The one real number for the table's Mark column. */
  mark?: { value: string; label: string };
  /** The main things built here, each shown as a small drawing of how it works. */
  shows?: WorkShow[];
  /** Smaller work, or other things worth knowing, one per line, under `alsoTitle` ("Also built"). */
  also?: string[];
  alsoTitle?: string;
  time: "full-time" | "part-time";
}

export interface SocialLink {
  name: string;
  url: string;
  /** What a visitor finds there. */
  note: string;
}

// Notion Types
export interface NotionRichText {
  type: string;
  text?: {
    content: string;
    link?: {
      url: string;
    } | null;
  };
  plain_text: string;
  href?: string | null;
}

export interface NotionFile {
  name: string;
  file: {
    url: string;
  };
  type: "file" | "external";
  expiry_time?: string | null;
}

export interface NotionCover {
  type: "file" | "external";
  url: string;
  expiry_time?: string | null;
}

export interface NotionIcon {
  type: "emoji" | "file" | "external";
  url?: string;
  emoji?: string;
}

export interface NotionProperty {
  id: string;
  type: string;
  title?: NotionRichText[];
  rich_text?: NotionRichText[];
  number?: number | null;
  select?: {
    id: string;
    name: string;
    color: string;
  } | null;
  multi_select?: Array<{
    id: string;
    name: string;
    color: string;
  }>;
  date?: {
    start: string;
    end?: string | null;
    time_zone?: string | null;
  } | null;
  checkbox?: boolean;
  url?: string | null;
  email?: string | null;
  phone_number?: string | null;
  files?: NotionFile[];
}

export interface NotionPage {
  id: string;
  created_time: string;
  last_edited_time: string;
  url: string;
  cover?: NotionCover | null;
  icon?: NotionIcon | null;
  properties: Record<string, NotionProperty>;
}

export interface TransformedNotionItem {
  id: string;
  created_time: string;
  last_edited_time: string;
  url: string;
  cover?: NotionCover;
  icon?: NotionIcon;
  [key: string]:
    | string
    | number
    | boolean
    | string[]
    | NotionFile[]
    | NotionCover
    | NotionIcon
    | null
    | undefined;
}

export interface NotionAPIResponse {
  success: boolean;
  data: TransformedNotionItem[];
  total_count: number;
  error?: string;
  message?: string;
}
