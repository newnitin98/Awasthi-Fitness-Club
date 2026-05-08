import type { Metadata } from "next";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { LINKS } from "@/lib/constants";
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Tour Awasthi Fitness Club — Jabalpur's best gym. See our equipment, training floor, CrossFit rig, and member transformations.",
};

/* [TBC] — replace ALL images with real photos from the gym owner */
const galleryGroups = [
  {
    label: "Training Floor & Equipment",
    images: [
      { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80", alt: "Main training floor" },
      { src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80", alt: "Barbell training" },
      { src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80", alt: "CrossFit rig" },
      { src: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=600&q=80", alt: "Free weights zone" },
      { src: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=600&q=80", alt: "Dumbbell rack" },
      { src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80", alt: "Squat rack" },
    ],
  },
  {
    label: "Members Training",
    images: [
      { src: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&q=80", alt: "Weight training" },
      { src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80", alt: "Personal training session" },
      { src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80", alt: "Cardio zone" },
    ],
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0D0D0D] pt-32 pb-16 px-4 text-center">
        <SectionLabel>Photos</SectionLabel>
        <h1
          className="text-6xl md:text-7xl text-white mt-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Inside AFC.
        </h1>
        <p className="text-gray-400 text-lg mt-6 max-w-xl mx-auto">
          See our equipment, training floor, and the community that trains here every
          day. [Real photos to be added from owner]
        </p>
      </section>

      {/* Gallery groups */}
      {galleryGroups.map((group) => (
        <section key={group.label} className="section-pad bg-[#1A1A1A] border-t border-[#2A2A2A]">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <h2
              className="text-3xl text-white mb-8"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {group.label}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {group.images.map((img) => (
                <div
                  key={img.alt}
                  className="aspect-[4/3] overflow-hidden rounded-xl img-overlay"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="bg-[#E31E24] py-16 px-4 text-center">
        <h2
          className="text-4xl text-white mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Like What You See? Come Visit.
        </h2>
        <p className="text-red-100 mb-8">
          Book a free trial and experience Awasthi Fitness Club for yourself.
        </p>
        <a
          href={LINKS.trialWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-[#E31E24] font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-all"
        >
          <MessageCircle size={18} />
          Book Free Trial Session
        </a>
      </section>
    </>
  );
}
