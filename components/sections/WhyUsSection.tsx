import { Award, Users, ShieldCheck, Layers, Star, MapPin } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { GYM } from "@/lib/constants";

const reasons = [
  {
    icon: Award,
    title: `Established in ${GYM.founded}`,
    body: "We've been doing this longer than most gyms have existed. Trust built over 22 years of consistent results.",
  },
  {
    icon: ShieldCheck,
    title: "Certified Expert Trainers",
    body: "Our coaches know their science. You get real programming, real feedback, and real results — not guesswork.",
  },
  {
    icon: Users,
    title: "Unisex & Inclusive",
    body: "Men, women, beginners, athletes — everyone is welcome here. No judgment. No ego. Just training.",
  },
  {
    icon: Layers,
    title: "Multiple Disciplines",
    body: "CrossFit, powerlifting, and traditional weight training — all available under one membership.",
  },
  {
    icon: Star,
    title: `${GYM.rating}★ Proven Community`,
    body: `${GYM.rating}-star Google rating from ${GYM.reviewCount}+ real members. Real results from real people — read what they say.`,
  },
  {
    icon: MapPin,
    title: "Two Convenient Branches",
    body: "Shastri Nagar (main) and Soul Fit Jabalpur — train at whichever location suits your schedule.",
  },
];

export default function WhyUsSection() {
  return (
    <section className="section-pad bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-12">
        <div className="text-center max-w-xl mx-auto">
          <SectionLabel>Why AFC</SectionLabel>
          <SectionHeading
            center
            sub="Jabalpur has options. Here's why thousands keep choosing us."
          >
            Why Jabalpur Trains at AFC.
          </SectionHeading>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.title}
                className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm card-hover flex flex-col gap-4"
              >
                <div className="w-11 h-11 rounded-lg bg-[#E31E24]/10 flex items-center justify-center">
                  <Icon size={22} className="text-[#E31E24]" />
                </div>
                <h3
                  className="text-xl text-[#0D0D0D]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {r.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{r.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
