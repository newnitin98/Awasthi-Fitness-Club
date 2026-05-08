import { MessageCircle, ChevronDown, Phone } from "lucide-react";
import { LINKS, GYM } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background — replace with real gym photo: style={{ backgroundImage: "url('/images/hero/gym.jpg')" }} */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80')",
        }}
        aria-hidden
      />
      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, rgba(13,13,13,0.82) 0%, rgba(13,13,13,0.65) 50%, rgba(227,30,36,0.25) 100%)",
        }}
        aria-hidden
      />

      {/* Red accent bar — top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#E31E24]" aria-hidden />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 text-center flex flex-col items-center gap-6 pt-20">
        {/* Eyebrow */}
        <div className="flex items-center gap-3">
          <div className="h-px w-8 bg-[#E31E24]" />
          <span className="text-xs font-bold text-[#E31E24] tracking-[0.25em] uppercase">
            Jabalpur · Since {GYM.founded}
          </span>
          <div className="h-px w-8 bg-[#E31E24]" />
        </div>

        {/* Headline */}
        <h1
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white leading-none tracking-wide"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Strength Has
          <br />
          <span className="text-[#E31E24]">a Home.</span>
        </h1>

        {/* Sub */}
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed">
          {`Jabalpur's Premier Unisex Gym Since ${GYM.founded}.`}
          <br />
          <span className="text-gray-400 text-base">
            CrossFit · Weight Training · Powerlifting
          </span>
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
          <a
            href={LINKS.trialWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#E31E24] hover:bg-[#B71C1C] text-white font-bold px-8 py-4 rounded-lg text-base transition-all hover:-translate-y-0.5 hover:shadow-xl shadow-red-900/40"
          >
            <MessageCircle size={18} />
            Book a Free Trial Session
          </a>
          <a
            href="#programs"
            className="flex items-center gap-2 border-2 border-white/60 text-white hover:border-white hover:bg-white/10 font-semibold px-8 py-4 rounded-lg text-base transition-all"
          >
            Explore Programs
          </a>
        </div>

        {/* Trust signals row */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-4">
          <span className="text-sm text-gray-400">
            ⭐ <strong className="text-white">{GYM.rating}</strong> Google Rating
          </span>
          <span className="text-sm text-gray-400">
            👥 <strong className="text-white">{GYM.reviewCount}+</strong> Members Reviewed
          </span>
          <span className="text-sm text-gray-400">
            🏋️ <strong className="text-white">22+</strong> Years of Training
          </span>
        </div>

        {/* Call link */}
        <a
          href={LINKS.call}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 transition-colors mt-1"
        >
          <Phone size={12} />
          {GYM.phone}
        </a>
      </div>

      {/* Scroll cue */}
      <a
        href="#trust"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-500 hover:text-gray-300 transition-colors"
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}
