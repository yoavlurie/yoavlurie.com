import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yoav Lurie",
  description:
    "Building and investing in durable systems — energy, infrastructure, networks, and capital allocation.",
  openGraph: {
    title: "Yoav Lurie",
    description:
      "Building and investing in durable systems — energy, infrastructure, networks, and capital allocation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
