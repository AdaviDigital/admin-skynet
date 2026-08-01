import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "SkyNet Admin Console",
    template: "%s | SkyNet Admin",
  },
  description: "Internal admin console for SkyNet — users, wallets, pricing, resellers, affiliates, support and audit logs.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-canvas text-ink antialiased">{children}</body>
    </html>
  );
}
