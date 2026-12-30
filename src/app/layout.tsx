import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little Place for Us 💌",
  description: "A little digital scrapbook filled with memories, letters, and love."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
