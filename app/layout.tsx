import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "PetalNest — Fresh Flowers, Delivered Same Day",
  description:
    "Hand-tied bouquets, festive garlands and living gifts from a neighbourhood florist. Cut fresh every morning, delivered the same day.",
  openGraph: {
    title: "PetalNest — Fresh Flowers, Delivered Same Day",
    description: "Hand-tied bouquets and living gifts, cut fresh every morning.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
