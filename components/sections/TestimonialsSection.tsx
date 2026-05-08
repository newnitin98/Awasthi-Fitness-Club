import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { testimonials } from "@/lib/data/testimonials";
import { GYM, LINKS } from "@/lib/constants";

export default function TestimonialsSection() {
  const featured = testimonials.slice(0, 3);
  return (
    <section className="section-pad bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-12">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto">
          <SectionLabel>Member Stories</SectionLabel>
          <SectionHeading
            center
            sub={`${GYM.rating}★ on Google · ${GYM.reviewCount}+ reviews · Real results from real people.`}
          >
            What Our Members Say.
          </SectionHeading>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>

        {/* Google CTA */}
        <div className="text-center">
          <a
            href={GYM.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-[#0D0D0D] text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white font-semibold px-6 py-3 rounded-lg transition-all text-sm"
          >
            ⭐ Read All {GYM.reviewCount}+ Reviews on Google →
          </a>
        </div>
      </div>
    </section>
  );
}
