// Readable defaults for rendered Markdown (posts and projects).
export const proseSx = {
  fontSize: "1.05rem",
  lineHeight: 1.75,
  "& h1, & h2, & h3": { lineHeight: 1.3, mt: 4, mb: 1.5 },
  "& h2": { fontSize: "1.5rem" },
  "& h3": { fontSize: "1.25rem" },
  "& p": { my: 2 },
  "& ul, & ol": { pl: 3 },
  "& li": { mb: 0.5 },
  "& img": { maxWidth: "100%", height: "auto" },
  "& hr": { border: 0, borderTop: 1, borderColor: "divider", my: 4 },
  "& blockquote": {
    borderLeft: 3,
    borderColor: "primary.main",
    m: 0,
    pl: 2,
    color: "text.secondary",
  },
  "& code": {
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize: "0.9em",
    bgcolor: "rgba(255,255,255,0.08)",
    px: 0.5,
    borderRadius: 1,
  },
  "& pre": { overflowX: "auto", p: 2, bgcolor: "rgba(255,255,255,0.06)", borderRadius: 1 },
  "& pre code": { bgcolor: "transparent", p: 0 },
};
