import type { Metadata } from "next";
import "./globals.css";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: "Next.js 16 Auth Scaffold",
  description:
    "Session auth for Next.js 16 built from scratch. Server actions, signed JWT cookies, bcrypt, direct Postgres. No auth library.",
  openGraph: {
    title: "Next.js 16 Auth Scaffold",
    description:
      "Session auth for Next.js 16 built from scratch. Server actions, signed JWT cookies, bcrypt, direct Postgres. No auth library.",
    url: appUrl,
    siteName: "Next.js 16 Auth Scaffold",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Next.js 16 Auth Scaffold",
    description:
      "Session auth for Next.js 16 built from scratch. Server actions, signed JWT cookies, bcrypt, direct Postgres. No auth library.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
