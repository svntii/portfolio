// Month and year or full date, written out without a date library and
// without shifting the day for the reader's time zone.
export function formatDate(iso: string, withDay = true) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    ...(withDay ? { day: "numeric" } : {}),
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d || 1)));
}

// Plain-text summary of a Markdown body for link previews.
export function excerpt(markdown: string, max = 160) {
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)|!\[[^\]]*\]\[[^\]]*\]/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*\[[^\]]+\]:.*$/gm, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/^#+\s.*$/gm, " ")
    .replace(/[*_`>#|]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(" ", max)).replace(/[,.;:]$/, "") + "…";
}

// URL-safe id from text: "Symptoms + importance" -> "symptoms-importance".
export function slugify(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Hands out unique slugs within one page: a repeated heading gets "-2".
export function createSlugger() {
  const seen = new Map<string, number>();
  return (text: string) => {
    const base = slugify(text) || "section";
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return n === 1 ? base : `${base}-${n}`;
  };
}

// Stable id for a career entry, e.g. "apple-2024".
export function jobId(job: { company: string; startDate: string }) {
  return `${slugify(job.company)}-${job.startDate.slice(0, 4)}`;
}
