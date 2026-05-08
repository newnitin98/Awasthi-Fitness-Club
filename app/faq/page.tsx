import type { Metadata } from "next";
import SectionLabel from "@/components/ui/SectionLabel";
import { LINKS, GYM } from "@/lib/constants";
import { MessageCircle } from "lucide-react";
import FAQAccordion from "./FAQAccordion";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Frequently asked questions about Awasthi Fitness Club — membership plans, timings, programs, and more. ${GYM.name}, ${GYM.address.city}.`,
};

export default function FAQPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0D0D0D] pt-32 pb-16 px-4 text-center">
        <SectionLabel>FAQ</SectionLabel>
        <h1
          className="text-6xl md:text-7xl text-white mt-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Frequently Asked Questions
        </h1>
        <p className="text-gray-400 text-lg mt-6 max-w-xl mx-auto">
          Everything you want to know about {GYM.name}. Can&apos;t find your answer?
          WhatsApp us.
        </p>
      </section>

      {/* Accordion */}
      <section className="section-pad bg-[#F5F5F5]">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <FAQAccordion />
        </div>
      </section>

      {/* Still have questions */}
      <section className="bg-[#1A1A1A] py-16 px-4 text-center">
        <h2
          className="text-4xl text-white mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Still Have Questions?
        </h2>
        <p className="text-gray-400 mb-8">
          Our team is on WhatsApp and ready to help.
        </p>
        <a
          href={LINKS.trialWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white font-bold px-8 py-4 rounded-lg transition-all"
        >
          <MessageCircle size={18} />
          Ask Us on WhatsApp
        </a>
      </section>
    </>
  );
}
