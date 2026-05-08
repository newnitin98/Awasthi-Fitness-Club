import type { Metadata } from "next";
import { testimonials } from "@/lib/data/testimonials";
import TestimonialCard from "@/components/ui/TestimonialCard";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { GYM, LINKS } from "@/lib/constants";
import { Star, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Testimonials & Reviews",
  description: `Read what ${GYM.reviewCount}+ members say about Awasthi Fitness Club — Jabalpur's top-rated gym with ${GYM.rating}★ on Google.`,
};

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0D0D0D] pt-32 pb-16 px-4 text-center">
        <SectionLabel>Member Stories</SectionLabel>
        <h1
          className="text-6xl md:text-7xl text-white mt-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Real Results. Real People.
        </h1>

        {/* Rating display */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={24} fill={i < Math.floor(GYM.rating) ? "#F5A623" : "#3D3D3D"} color="transparent" />
            ))}
          </div>
          <span className="text-3xl text-white font-bold" style={{ fontFamily: "var(--font-display)" }}>
            {GYM.rating}
          </span>
          <span className="text-gray-400 text-sm">{GYM.reviewCount}+ Google reviews</span>
        </div>
      </section>

      {/* All testimonials */}
      <section className="section-pad bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-10">
            * Testimonials shown are placeholder content. Real reviews to be collected from
            existing 158 Google reviews and direct member feedback before launch. [TBC]
          </p>
        </div>
      </section>

      {/* Google CTA */}
      <section className="bg-[#1A1A1A] py-16 px-4 text-center">
        <h2 className="text-4xl text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
          Want to Read More?
        </h2>
        <p className="text-gray-400 mb-8">
          We have {GYM.reviewCount}+ reviews on Google. Read what Jabalpur is saying about AFC.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={GYM.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#0D0D0D] font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-all"
          >
            ⭐ Read All Google Reviews
          </a>
          <a
            href={LINKS.trialWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#E31E24] hover:bg-[#B71C1C] text-white font-bold px-8 py-4 rounded-lg transition-all"
          >
            <MessageCircle size={18} />
            Book Free Trial
          </a>
        </div>
      </section>
    </>
  );
}
