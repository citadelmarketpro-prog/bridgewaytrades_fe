import type { Metadata } from "next";
import { truncateDescription } from "@/lib/seo";

// trade-news/page.tsx is a client component ("use client"), which can't
// export metadata/generateMetadata directly -- a sibling server-component
// layout is the standard way to attach metadata to a client page route.
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Market News & Analysis",
    alternates: { canonical: "/trade-news" },
    description: truncateDescription("Latest market news and analysis, sourced in real time — focused on stocks and equity markets."),
  };
}

export default function TradeNewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
