
import type { Metadata } from "next";
// @ts-expect-error CSS is processed by Next.js and has no TypeScript module declarations.
import "@/app/globals.css";
import ConditionalHeader from "@/components/ConditionalHeader";

export const metadata: Metadata = {
  title: "RoamRoute | Your Next Adventure",
  description:
    "Discover destinations, plan beautiful routes, and organize your next adventure with RoamRoute.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ConditionalHeader />
        {children}
      </body>
    </html>
  );
}
