import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Carecell Diagnostics — Care in every result",
  description: "Carecell Diagnostics brings your care team and health journey together, with care in every result.",
  icons: { icon: "/carecell-mark.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
