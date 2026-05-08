import { Check } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { facilities } from "@/lib/data/facilities";

const gymPhotos = [
  {
    src: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=600&q=80",
    alt: "Free weights zone",
  },
  {
    src: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=600&q=80",
    alt: "Weight rack",
  },
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",
    alt: "Training floor",
  },
  {
    src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80",
    alt: "Cardio zone",
  },
]; // [TBC] — replace all with real AFC gym photos

export default function FacilitiesSection() {
  return (
    <section className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left — text & checklist */}
        <div className="flex flex-col gap-6">
          <div>
            <SectionLabel>Our Facilities</SectionLabel>
            <SectionHeading
              sub="From Olympic barbells to cardio machines, squat racks to battle ropes — fully equipped for every style of training."
              accentLine
            >
              Everything You Need. Under One Roof.
            </SectionHeading>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {facilities.map((f) => (
              <li key={f.label} className="flex items-start gap-2 text-sm text-gray-700">
                <Check size={16} className="text-[#E31E24] mt-0.5 shrink-0" />
                <span>{f.label}</span>
              </li>
            ))}
          </ul>

          <a
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#E31E24] hover:gap-3 transition-all"
          >
            See Full Gallery →
          </a>
        </div>

        {/* Right — photo grid */}
        <div className="grid grid-cols-2 gap-3">
          {gymPhotos.map((p) => (
            <div
              key={p.alt}
              className="rounded-xl overflow-hidden aspect-square img-overlay"
            >
              <img
                src={p.src}
                alt={p.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
