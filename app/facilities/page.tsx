import type { Metadata } from "next";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { GYM, LINKS } from "@/lib/constants";
import { MessageCircle, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Facilities",
  description: `World-class gym facilities at Awasthi Fitness Club, Jabalpur — free weights, CrossFit rig, powerlifting platform, cardio zone, and more. ${GYM.address.city}.`,
};

/* [TBC] — replace placeholder images with real gym photos */
const zones = [
  {
    name: "Free Weights Zone",
    desc: "Extensive dumbbell range, barbells, and Olympic plates — everything a serious lifter needs.",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    features: ["Dumbbells 1–60 kg", "Olympic barbells", "Weight plates to 50 kg", "Flat, incline & decline benches"],
  },
  {
    name: "CrossFit Rig",
    desc: "Full-height rig with pull-up bars, rings, rope climbs, and box jumps for functional training.",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
    features: ["Pull-up & muscle-up bars", "Gymnastics rings", "Rope climb", "Plyo boxes", "Kettlebells"],
  },
  {
    name: "Powerlifting Platform",
    desc: "Dedicated deadlift and squat platforms with competition-spec bars and bumper plates.",
    img: "https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=800&q=80",
    features: ["Competition-spec squat rack", "Deadlift platforms", "Bumper plates", "Belt & chalk available"],
  },
  {
    name: "Cardio Zone",
    desc: "Modern cardio equipment for warm-up, conditioning, and endurance training.",
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80",
    features: ["Treadmills", "Stationary bikes", "Rowing machines", "Elliptical trainers"],
  },
  {
    name: "Women's Fitness Area",
    desc: "A dedicated, comfortable space for women's fitness batches with all the equipment needed.",
    img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
    features: ["Resistance machines", "Yoga mats", "Resistance bands", "Light dumbbells"],
  },
  {
    name: "Locker Rooms",
    desc: "Clean, secure changing rooms with lockers — so you can come straight from work.",
    img: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&q=80",
    features: ["Secure lockers", "Changing area", "Clean washrooms", "Separate for men & women"],
  },
];

const amenities = [
  "AC training floor",
  "Free Wi-Fi",
  "Certified trainers on floor always",
  "Drinking water station",
  "First aid kit",
  "CCTV for safety",
  "Parking available",
  "Welcoming to all fitness levels",
];

export default function FacilitiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0D0D0D] pt-32 pb-16 px-4 text-center">
        <SectionLabel>World-Class Equipment</SectionLabel>
        <h1
          className="text-6xl md:text-7xl text-white mt-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Built for Serious Training.
        </h1>
        <p className="text-gray-400 text-lg mt-6 max-w-xl mx-auto">
          From beginner to competitive athlete — our facility has everything you need to
          train hard and recover right.
        </p>
      </section>

      {/* Zones Grid */}
      <section className="section-pad bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <SectionLabel>Training Zones</SectionLabel>
            <SectionHeading center sub="Every zone designed with purpose. Every piece of equipment chosen for results.">
              Our Spaces.
            </SectionHeading>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {zones.map((zone) => (
              <div key={zone.name} className="bg-white rounded-2xl overflow-hidden shadow-sm card-hover">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={zone.img}
                    alt={zone.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3
                    className="text-xl text-[#0D0D0D] mb-2"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {zone.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 leading-relaxed">{zone.desc}</p>
                  <ul className="flex flex-col gap-1.5">
                    {zone.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle2 size={14} className="text-[#E31E24] shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="section-pad bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <SectionLabel>Amenities</SectionLabel>
          <SectionHeading center sub="Everything that makes your training experience smooth.">
            More Than Just Equipment.
          </SectionHeading>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
            {amenities.map((a) => (
              <div
                key={a}
                className="bg-[#F5F5F5] rounded-xl p-4 flex items-center gap-3"
              >
                <CheckCircle2 size={16} className="text-[#E31E24] shrink-0" />
                <span className="text-sm font-medium text-[#0D0D0D]">{a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Address banner */}
      <section className="bg-[#0D0D0D] py-12 px-4 text-center">
        <p className="text-gray-400 text-sm uppercase tracking-widest mb-2">Location</p>
        <p className="text-white text-lg font-semibold">{GYM.address.full}</p>
        <p className="text-gray-500 text-sm mt-1">
          {GYM.hours.map((h) => `${h.days}: ${h.time}`).join(" · ")}
        </p>
      </section>

      {/* CTA */}
      <section className="bg-[#E31E24] py-16 px-4 text-center">
        <h2 className="text-4xl text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
          Come See It for Yourself.
        </h2>
        <p className="text-red-100 mb-8 max-w-md mx-auto">
          Book a free trial session and walk through the facility with one of our coaches.
        </p>
        <a
          href={LINKS.trialWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-[#E31E24] font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-all"
        >
          <MessageCircle size={18} />
          Book Free Tour on WhatsApp
        </a>
      </section>
    </>
  );
}
