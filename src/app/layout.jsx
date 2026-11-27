import "@fontsource-variable/sora";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@/styles/globals.css";
import "@/styles/pages.css";
import { Shell } from "@/components/layout/Shell";
import { site } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(site.url),
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6F3EF",
};

export default function RootLayout({ children }) {
  return (
    // browser extensions add attributes to <html> before React loads; this ignores
    // mismatches on this element's own attributes only, not on anything inside it
    <html lang="en" className="js" suppressHydrationWarning>
      <body className="min-h-screen overflow-x-clip">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
