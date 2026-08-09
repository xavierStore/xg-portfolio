import type { Metadata } from "next";
import "./globals.css";

const base = new URL("https://xavierStore.github.io/xg-portfolio/");
const title = "Xavier Goh | Mobile Software Engineer";
const description = "I make mobile apps, useful tools, and simple web experiences.";

export const dynamic = "force-static";

export const metadata: Metadata = {
  metadataBase: base,
  title,
  description,
  icons: {
    icon: new URL("xavier-avatar.jpg", base).toString(),
    shortcut: new URL("xavier-avatar.jpg", base).toString(),
  },
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: new URL("og.png", base).toString(), width: 1200, height: 630, alt: "Xavier Goh: I like making cool stuff." }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [new URL("og.png", base).toString()],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
