import { MessageCircle, Phone } from "lucide-react";
import { LINKS } from "@/lib/constants";

export default function MembershipCTA() {
  return (
    <section
      className="section-pad relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #B71C1C 0%, #E31E24 50%, #B71C1C 100%)",
      }}
    >
      {/* Decorative circles */}
      <div
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-10 border-4 border-white"
        aria-hidden
      />
      <div
        className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full opacity-10 border-4 border-white"
        aria-hidden
      />

      <div className="relative max-w-4xl mx-auto px-4 md:px-6 text-center flex flex-col items-center gap-8">
        <div>
          <p className="text-red-200 text-xs font-bold tracking-[0.2em] uppercase mb-4">
            Membership Plans
          </p>
          <h2
            className="text-5xl md:text-6xl text-white leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ready to Start Your
            <br />
            Transformation?
          </h2>
          <p className="text-red-100 text-lg mt-4 max-w-xl mx-auto leading-relaxed">
            Join Jabalpur&apos;s most trusted gym. Flexible membership plans designed
            for every goal and budget. Your first session is on us.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="/membership"
            className="flex items-center justify-center gap-2 bg-white text-[#E31E24] hover:bg-gray-100 font-bold px-8 py-4 rounded-lg transition-all hover:-translate-y-0.5 shadow-xl text-base"
          >
            View Membership Plans
          </a>
          <a
            href={LINKS.membershipWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white font-bold px-8 py-4 rounded-lg transition-all hover:-translate-y-0.5 text-base"
          >
            <MessageCircle size={18} />
            WhatsApp Us Now
          </a>
          <a
            href="tel:+91XXXXXXXXXX"
            className="flex items-center justify-center gap-2 border-2 border-white/60 text-white hover:border-white hover:bg-white/10 font-semibold px-8 py-4 rounded-lg transition-all text-base"
          >
            <Phone size={18} />
            Call Us
          </a>
        </div>

        <p className="text-red-200 text-sm">
          No commitment required for the first session.
        </p>
      </div>
    </section>
  );
}
