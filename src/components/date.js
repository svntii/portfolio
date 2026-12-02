import { formatDate } from "@/lib/format";

// Dates from front matter ("2024-08-06"), written out in UTC so the day
// never shifts with the reader's time zone.
export default function Date({ dateString }) {
  return <time dateTime={dateString}>{formatDate(dateString)}</time>;
}

export function DateShort({ dateString }) {
  return <time dateTime={dateString}>{formatDate(dateString, false)}</time>;
}

export function DateShortString({ dateString }) {
  return formatDate(dateString, false);
}
