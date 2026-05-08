import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import ProgramCard from "@/components/ui/ProgramCard";
import { programs } from "@/lib/data/programs";

export default function ProgramsSection() {
  return (
    <section id="programs" className="section-pad bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <SectionLabel>What We Offer</SectionLabel>
          <SectionHeading
            light
            center
            sub="From your first workout to elite powerlifting — we have the program for you."
          >
            Train the Way You Want.
          </SectionHeading>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((p) => (
            <ProgramCard key={p.id} program={p} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="/programs"
            className="inline-flex items-center gap-2 border-2 border-[#E31E24] text-[#E31E24] hover:bg-[#E31E24] hover:text-white font-semibold px-8 py-3 rounded-lg transition-all text-sm"
          >
            View All Programs →
          </a>
        </div>
      </div>
    </section>
  );
}
