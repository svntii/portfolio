import React from "react";
import { CopyLink } from "../copyLink";
import { createSlugger } from "@/lib/format";

// Plain text of a heading's children, for its id.
function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (React.isValidElement(node)) {
    return textOf((node.props as { children?: React.ReactNode }).children);
  }
  return "";
}

// ReactMarkdown components that give h2 and h3 headings stable ids, so a
// link like /blog/alignment#causes opens at that section, with a
// copy-link button beside each heading. Make one set per page render, so
// a repeated heading gets "-2" and the ids stay the same every build.
export function anchoredHeadings() {
  const slug = createSlugger();
  const make = (Tag: "h2" | "h3") => {
    function AnchoredHeading({ children }: { children?: React.ReactNode }) {
      const id = slug(textOf(children));
      return (
        <Tag id={id}>
          {children}
          <CopyLink href={`#${id}`} label={textOf(children)} sx={{ ml: 0.5, verticalAlign: "middle" }} />
        </Tag>
      );
    }
    return AnchoredHeading;
  };
  return { h2: make("h2"), h3: make("h3") };
}
