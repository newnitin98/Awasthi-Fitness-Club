import type { Metadata } from "next";
import { plans } from "@/lib/data/plans";
import MembershipPlanCard from "@/components/ui/MembershipPlanCard";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { LINKS, GYM } from "@/lib/constants";
import { Check, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Membership Plans",
  description:
    "Flexible gym membership plans at Awasthi Fitness Club, Jabalpur. Monthly, quarterly & annual options. Join Jabalpur's best gym today.",
};

const included = [
  "Full gym access during all open hours",
  "All group training sessions",
  "Certified trainer on the floor",
  "Locker room & changing facilities",
  "Separate men's & women's areas",
  "Free trial session before committing",
];

export default function MembershipPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0D0D0D] pt-32 pb-16 px-4 text-center">
        <SectionLabel>Membership</SectionLabel>
        <h1
          className="text-6xl md:text-7xl text-white mt-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Plans for Every Goal.
        </h1>
        <p className="text-gray-400 text-lg mt-6 max-w-xl mx-auto">
          Flexible options built for your budget and commitment level. No hidden charges.
          No lock-in pressure.
        </p>
      </section>

      {/* Plan cards */}
      <section className="section-pad bg-[#F5F5F5]">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {plans.map((plan) => (
              <MembershipPlanCard key={plan.id} plan={plan} />
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-8">
            * Prices shown are placeholder values. WhatsApp us or visit the gym for current
            pricing. [TBC — prices to be updated with real data from owner]
          </p>
        </div>
      </section>

      {/* What's always included */}
      <section className="section-pad bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center flex flex-col gap-10">
          <div>
            <SectionLabel>Every Plan Includes</SectionLabel>
            <SectionHeading center>No Extras. No Hidden Costs.</SectionHeading>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {included.map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 bg-[#F5F5F5] rounded-xl">
                <Check size={18} className="text-[#E31E24] mt-0.5 shrink-0" />
                <span className="text-gray-700 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free trial CTA */}
      <section className="bg-[#1A1A1A] py-16 px-4">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <h2
            className="text-5xl text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Try Before You Join.
          </h2>
          <p className="text-gray-400 text-lg">
            We offer a completely free trial session — no payment, no commitment. Come
            experience {GYM.name} before making any decision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={LINKS.trialWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white font-bold px-8 py-4 rounded-lg transition-all"
            >
              <MessageCircle size={18} />
              Book Free Trial on WhatsApp
            </a>
            <a
              href={LINKS.call}
              className="flex items-center justify-center gap-2 border-2 border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-lg transition-all"
            >
              Call Us to Join
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
