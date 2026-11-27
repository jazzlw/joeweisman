import type { Metadata } from "next";
import { readDoc } from "@/lib/content";

export const metadata: Metadata = { title: "Sayings" };

export default function SayingsPage() {
  const doc = readDoc("sayings");

  return (
    <main className="page" id="main">
      <h1 className="page-title">{doc.title ?? "Sayings"}</h1>
      <hr className="rule" />

      {/* Source is ours and lives in the repo, so this HTML is trusted —
          same as the obituary and service pages. See ARCHITECTURE.md →
          "Security boundaries". */}
      <div className="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
    </main>
  );
}
