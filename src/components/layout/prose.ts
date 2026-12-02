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

// The panel an article sits on, so long text stays readable over the
// animated background on every screen size.
export const articleSx = {
  bgcolor: "rgba(10, 10, 14, 0.78)",
  border: 1,
  borderColor: "rgba(255, 255, 255, 0.08)",
  borderRadius: 3,
  px: { xs: 2, sm: 4 },
  py: { xs: 2.5, sm: 4 },
  mx: { xs: -0.5, sm: 0 },
};
