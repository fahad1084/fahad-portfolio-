import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

const siteUrl = "https://fahad-portfolio-nu.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muhammad Fahad Noor | Flutter & Frontend Developer",
    template: "%s | Muhammad Fahad Noor",
  },
  description:
    "Portfolio of Muhammad Fahad Noor; Flutter & frontend developer, final year CS student at Air University Islamabad building Vertex Flow, an automated ML platform.",
  keywords: [
    "Muhammad Fahad Noor",
    "Flutter developer",
    "Frontend developer",
    "React developer",
    "Air University Islamabad",
    "Vertex Flow",
    "Portfolio",
  ],
  authors: [{ name: "Muhammad Fahad Noor" }],
  creator: "Muhammad Fahad Noor",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Muhammad Fahad Noor",
    title: "Muhammad Fahad Noor | Flutter & Frontend Developer",
    description:
      "Flutter & frontend developer, final year CS student building Vertex Flow, an automated ML platform.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Fahad Noor | Flutter & Frontend Developer",
    description:
      "Flutter & frontend developer, final year CS student building Vertex Flow, an automated ML platform.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-bg text-text font-body">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
