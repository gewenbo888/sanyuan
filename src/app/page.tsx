import Hero from "@/components/Hero";
import AtlasGrid from "@/components/AtlasGrid";
import AxisColumns from "@/components/AxisColumns";
import Manifesto from "@/components/Manifesto";

export default function Home() {
  return (
    <main className="pt-20">
      <Hero />

      <section id="atlas" className="max-w-7xl mx-auto px-6 py-24">
        <div className="max-w-3xl mb-14">
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted mb-4">
            The Atlas · 图谱
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-paper leading-tight">
            Seventeen triads. One grammar.
          </h2>
          <p className="mt-4 text-bone text-lg leading-relaxed">
            From the cosmos to the wallet, from quantum to attention. Click any cell to enter the room.
          </p>
        </div>
        <AtlasGrid />
      </section>

      <AxisColumns />
      <Manifesto />
    </main>
  );
}
