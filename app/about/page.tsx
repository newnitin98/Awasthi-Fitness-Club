import type { Metadata } from "next";
import { GYM, LINKS } from "@/lib/constants";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about Awasthi Fitness Club — Jabalpur's most trusted unisex gym since ${GYM.founded}. Our story, mission, trainers, and two Jabalpur branches.`,
};

const milestones = [
  { year: "2002", title: "Founded", desc: "Awasthi Fitness Club opens its doors in Shastri Nagar, Jabalpur — with a vision to bring world-class fitness to the city." },
  { year: "2005", title: "CrossFit Introduced", desc: "One of the first gyms in Jabalpur to introduce CrossFit training, attracting a new generation of serious athletes." },
  { year: "2010", title: "Powerlifting Program Launched", desc: "Dedicated powerlifting coaching and competition prep begins, producing Jabalpur's finest lifters." },
  { year: "2018", title: "Unisex Expansion", desc: "Dedicated women's fitness batches introduced, making AFC truly inclusive and welcoming for all." },
  { year: "2022", title: "Soul Fit Launched", desc: "Second branch opens under @soulfitjabalpur, expanding AFC's reach across the city." },
  { year: "2024", title: "158+ Google Reviews", desc: "Community trust hits new heights — 4.6★ from 158+ verified Google reviews. Still growing." },
];

/* [TBC] trainer cards — replace with real trainer data from owner */
const trainers = [
  { name: "[Trainer Name]",    role: "Head Coach & Founder",         spec: "Weight Training · Strength & Conditioning", initials: "AT", years: "22+" },
  { name: "[Trainer Name]",    role: "CrossFit Coach",               spec: "CrossFit · Functional Fitness",              initials: "RC", years: "8+"  },
  { name: "[Trainer Name]",    role: "Powerlifting Coach",           spec: "Powerlifting · Competition Prep",            initials: "VK", years: "6+"  },
  { name: "[Trainer Name]",    role: "Women's Fitness Specialist",   spec: "Strength · Cardio · Flexibility",            initials: "PM", years: "5+"  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-[#0D0D0D] pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <SectionLabel>Est. {GYM.founded}</SectionLabel>
          <h1
            className="text-6xl md:text-7xl text-white mt-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            About Awasthi Fitness Club
          </h1>
          <p className="text-gray-400 text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
            22 years of training Jabalpur. One mission — transform lives, one rep at a time.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-5">
            <SectionLabel>Our Story</SectionLabel>
            <SectionHeading accentLine>The Gym That Jabalpur Trusts.</SectionHeading>
            <p className="text-gray-700 leading-relaxed">
              {GYM.name} was founded in 2002 in Shastri Nagar, Jabalpur — with a simple but
              powerful belief: every person in this city deserves access to world-class fitness
              training, expert coaching, and a community that lifts them up.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Over 22 years, we have trained thousands of members — from complete beginners
              picking up their first dumbbell, to competitive powerlifters stepping onto the
              platform. We are a unisex gym that welcomes all genders, all fitness levels,
              and all goals.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Today, with two locations across Jabalpur and certified coaches across CrossFit,
              powerlifting, and personal training, AFC continues to be the gym Jabalpur
              trusts most — proven by{" "}
              <strong>{GYM.reviewCount}+ Google reviews and a {GYM.rating}★ rating.</strong>
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
              alt="Awasthi Fitness Club training floor"
              className="w-full h-80 object-cover"
            />
            {/* [TBC] — real gym interior photo */}
          </div>
        </div>
      </section>

      {/* Mission + Vision */}
      <section className="section-pad bg-[#F5F5F5]">
        <div className="max-w-5xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8">
          <div className="bg-[#E31E24] rounded-2xl p-8 text-white">
            <h2 className="text-3xl mb-4" style={{ fontFamily: "var(--font-display)" }}>Our Mission</h2>
            <p className="text-red-100 leading-relaxed">
              To make world-class fitness accessible to every person in Jabalpur —
              through expert coaching, inclusive training environments, and a community
              that pushes each other to be better every single day.
            </p>
          </div>
          <div className="bg-[#1A1A1A] rounded-2xl p-8 text-white">
            <h2 className="text-3xl mb-4" style={{ fontFamily: "var(--font-display)" }}>Our Vision</h2>
            <p className="text-gray-300 leading-relaxed">
              To be Madhya Pradesh&apos;s most trusted fitness brand — known not just for the
              strength of our members, but for the character of our coaching and the
              quality of our community.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad bg-white">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <SectionLabel>Our Journey</SectionLabel>
            <SectionHeading center>22 Years of Milestones.</SectionHeading>
          </div>
          <div className="flex flex-col gap-0">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-[#E31E24] text-white flex items-center justify-center text-xs font-bold shrink-0">
                    {m.year.slice(2)}
                  </div>
                  {i < milestones.length - 1 && (
                    <div className="w-px flex-1 bg-gray-200 my-1" />
                  )}
                </div>
                <div className={`pb-8 ${i === milestones.length - 1 ? "" : ""}`}>
                  <p className="text-xs font-bold text-[#E31E24] mb-1">{m.year}</p>
                  <h3 className="text-lg font-bold text-[#0D0D0D] mb-2">{m.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section className="section-pad bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <SectionLabel>The Team</SectionLabel>
            <SectionHeading light center sub="[TBC — trainer details to be confirmed with gym owner before launch]">
              Our Certified Coaches.
            </SectionHeading>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trainers.map((t) => (
              <div
                key={t.name + t.role}
                className="bg-[#0D0D0D] rounded-xl p-6 text-center border border-[#2A2A2A] card-hover"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#E31E24] to-[#B71C1C] flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4"
                  style={{ fontFamily: "var(--font-display)" }}>
                  {t.initials}
                </div>
                {/* [TBC] — replace initials circle with real trainer photo */}
                <h3 className="text-white font-bold mb-1 text-sm">{t.name}</h3>
                <p className="text-[#E31E24] text-xs font-semibold mb-2">{t.role}</p>
                <p className="text-gray-500 text-xs">{t.spec}</p>
                <p className="text-gray-600 text-xs mt-2">{t.years} years experience</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Branches */}
      <section className="section-pad bg-[#F5F5F5]">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <div className="text-center mb-10">
            <SectionLabel>Locations</SectionLabel>
            <SectionHeading center>Two Branches Across Jabalpur.</SectionHeading>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <span className="text-xs font-bold text-[#E31E24] tracking-widest uppercase">Main Branch</span>
              <h3 className="text-2xl mt-2 mb-3" style={{ fontFamily: "var(--font-display)" }}>
                Awasthi Fitness Club
              </h3>
              <p className="text-gray-600 text-sm mb-4">{GYM.address.full}</p>
              <a href={LINKS.directions} target="_blank" rel="noopener noreferrer"
                className="text-sm font-semibold text-[#E31E24] hover:underline">
                Get Directions →
              </a>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <span className="text-xs font-bold text-[#3D3D3D] tracking-widest uppercase">Second Branch</span>
              <h3 className="text-2xl mt-2 mb-3" style={{ fontFamily: "var(--font-display)" }}>
                Soul Fit Jabalpur
              </h3>
              <p className="text-gray-600 text-sm mb-4">[Address — TBC from owner]</p>
              <a href={GYM.branch2Instagram} target="_blank" rel="noopener noreferrer"
                className="text-sm font-semibold text-[#E31E24] hover:underline">
                Follow on Instagram →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#E31E24] py-16 px-4 text-center">
        <h2 className="text-5xl text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
          Come See Us in Jabalpur.
        </h2>
        <p className="text-red-100 mb-8">Book a free trial session. No commitment required.</p>
        <a href={LINKS.trialWhatsapp} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-[#E31E24] font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-all">
          <MessageCircle size={18} />
          Book Free Trial on WhatsApp
        </a>
      </section>
    </>
  );
}
