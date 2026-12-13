import type { Metadata } from "next";
import TeamGrid from "@/components/TeamGrid";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the dedicated leaders and members of Ajeevan Samarpan Parivaar working day and night to turn our vision into reality.",
};

export default function TeamPage() {
  return (
    <>
      <header className="bg-green-900 py-12 md:py-14 text-center text-white px-4 border-b border-green-950/20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">Meet Our Team</h1>
          <p className="text-green-100 text-base md:text-lg max-w-2xl mx-auto">
            The dedicated souls working day and night to turn our vision into
            reality.
          </p>
        </div>
      </header>

      <section className="py-14 md:py-16 px-4 max-w-7xl mx-auto w-full">
        <TeamGrid />
      </section>
    </>
  );
}
