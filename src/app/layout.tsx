import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mercy — Product Designer",
  description:
    "Product Designer based in Nigeria. Designing clarity in complex systems — identity verification, workflow platforms, and service marketplaces.",
  openGraph: {
    title: "Mercy — Product Designer",
    description: "Designing clarity in complex systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-brand-black text-white font-body antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
