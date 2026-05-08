import type { Metadata } from "next";
import { programs } from "@/lib/data/programs";
import ProgramCard from "@/components/ui/ProgramCard";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { LINKS } from "@/lib/constants";
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Training Programs",
  description:
    "CrossFit, Powerlifting, Weight Training, Personal Training, Women's Fitness & Beginner Programs at Awasthi Fitness Club, Jabalpur.",
};

export default function ProgramsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0D0D0D] pt-32 pb-16 px-4 text-center">
        <SectionLabel>What We Offer</SectionLabel>
        <h1
          className="text-6xl md:text-7xl text-white mt-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Training Programs
        </h1>
        <p className="text-gray-400 text-lg mt-6 max-w-xl mx-auto">
          From your first workout to elite powerlifting — find the program that matches
          your goal.
        </p>
      </section>

      {/* All programs */}
      <section className="section-pad bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((p) => (
              <ProgramCard key={p.id} program={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#E31E24] py-16 px-4 text-center">
        <h2 className="text-4xl text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
          Not Sure Which Program Is Right for You?
        </h2>
        <p className="text-red-100 mb-8">
          WhatsApp us — our trainers will recommend the best fit for your goal and
          experience level.
        </p>
        <a
          href={LINKS.trialWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-[#E31E24] font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-all"
        >
          <MessageCircle size={18} />
          Ask Us on WhatsApp
        </a>
      </section>
    </>
  );
}
