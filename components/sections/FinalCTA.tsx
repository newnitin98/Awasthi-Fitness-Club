import { MessageCircle } from "lucide-react";
import { LINKS } from "@/lib/constants";

export default function FinalCTA() {
  return (
    <section className="bg-[#0D0D0D] py-20 px-4 text-center">
      <p
        className="text-[#E31E24] text-xs font-bold tracking-[0.2em] uppercase mb-4"
      >
        Start Today
      </p>
      <h2
        className="text-5xl md:text-7xl text-white mb-6"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Your Strongest Self
        <br />
        Is Waiting.
      </h2>
      <p className="text-gray-400 text-lg mb-10 max-w-md mx-auto">
        Book a free trial session — no payment, no commitment. Just show up and feel
        the difference.
      </p>
      <a
        href={LINKS.trialWhatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 bg-[#E31E24] hover:bg-[#B71C1C] text-white font-bold px-10 py-5 rounded-xl text-lg transition-all hover:-translate-y-1 hover:shadow-2xl shadow-red-900/40"
      >
        <MessageCircle size={22} />
        Book Your Free Trial Session
      </a>
    </section>
  );
}
