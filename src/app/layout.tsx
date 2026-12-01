import type { Metadata, Viewport } from "next";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { AppShell } from "@/components/appShell";

const description =
  "Santiago Rodriguez is a software engineer in New York City. Projects, blog posts, career history and resume.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.svntiiago.com"),
  title: {
    default: "Santiago Rodriguez",
    template: "%s | Santiago Rodriguez",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "svntiiago.com",
    title: "Santiago Rodriguez",
    description,
    url: "/",
  },
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <AppShell>{children}</AppShell>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
