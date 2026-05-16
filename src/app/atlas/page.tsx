import type { Metadata } from "next";
import AtlasGrid from "@/components/AtlasGrid";

export const metadata: Metadata = {
  title: "The Atlas · Sanyuan",
  description: "Every triad in one room. From the cosmos to the wallet.",
};

export default function AtlasPage() {
  return (
    <main className="pt-28 pb-10">
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="max-w-3xl mb-12">
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted mb-4">
            The Atlas · 图谱
          </div>
          <h1 className="font-display text-5xl md:text-7xl text-paper leading-tight">
            <span className="font-han">图谱</span><span className="text-bone"> · </span>The Atlas
          </h1>
          <p className="mt-6 text-bone text-lg leading-relaxed">
            Seventeen triads, organized into seven groups — from the meta-trinity itself, through the human worlds, into physics, mind, machines, creation, and the trust machine. Click any cell to enter.
          </p>
        </div>
        <AtlasGrid />
      </section>
    </main>
  );
}
