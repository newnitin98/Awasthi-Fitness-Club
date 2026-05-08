import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { GYM } from "@/lib/constants";

const stats = [
  { value: "22+",  label: "Years of Training"   },
  { value: "1K+",  label: "Members Trained"      },  // [TBC]
  { value: "3+",   label: "Certified Trainers"   },  // [TBC]
  { value: "2",    label: "Jabalpur Branches"    },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-pad bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left — text */}
        <div className="flex flex-col gap-6">
          <div>
            <SectionLabel>Our Story</SectionLabel>
            <SectionHeading accentLine>
              22 Years. Thousands of Members. One Mission.
            </SectionHeading>
          </div>

          <p className="text-gray-700 leading-relaxed">
            {GYM.name} was founded in Jabalpur with a single belief — that every
            person deserves access to world-class fitness training, right in their
            own city.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Since {GYM.founded}, we have trained beginners, working professionals,
            students, and competitive powerlifters under one roof. We are a unisex
            gym that welcomes everyone — no matter where you are starting from.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Today, with two locations across Jabalpur and a team of certified
            trainers, we remain committed to the same mission:{" "}
            <strong className="text-[#0D0D0D]">
              transform lives, one rep at a time.
            </strong>
          </p>

          <a
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#E31E24] hover:gap-3 transition-all"
          >
            Meet Our Team →
          </a>
        </div>

        {/* Right — stats grid + photo placeholder */}
        <div className="flex flex-col gap-6">
          {/* Trainer photo placeholder */}
          <div
            className="rounded-2xl overflow-hidden aspect-video md:aspect-[4/3] relative bg-[#1A1A1A]"
          >
            <img
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80"
              alt="Training at Awasthi Fitness Club"
              className="w-full h-full object-cover opacity-90"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <p
                className="text-white text-xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Est. {GYM.founded}
              </p>
              <p className="text-gray-300 text-xs">Shastri Nagar, Jabalpur</p>
            </div>
            {/* [TBC] — replace with actual gym or trainer photo */}
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-white rounded-xl p-5 text-center shadow-sm border border-gray-100 card-hover"
              >
                <p
                  className="text-4xl text-[#E31E24]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {s.value}
                </p>
                <p className="text-xs text-gray-500 mt-1 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
