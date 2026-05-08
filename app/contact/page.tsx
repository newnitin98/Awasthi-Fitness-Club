import type { Metadata } from "next";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { GYM, LINKS } from "@/lib/constants";
import { MapPin, Phone, Clock, MessageCircle, Navigation } from "lucide-react";
import InstagramIcon from "@/components/ui/InstagramIcon";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact Awasthi Fitness Club — Shastri Nagar, Jabalpur. Call, WhatsApp, or get directions. Free trial session available.`,
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0D0D0D] pt-32 pb-16 px-4 text-center">
        <SectionLabel>Get in Touch</SectionLabel>
        <h1
          className="text-6xl md:text-7xl text-white mt-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Find Us in Jabalpur.
        </h1>
        <p className="text-gray-400 text-lg mt-6 max-w-xl mx-auto">
          Walk in, call, or WhatsApp. We&apos;re here to help you start or elevate your
          fitness journey.
        </p>
      </section>

      {/* Contact info + map */}
      <section className="section-pad bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12">
          {/* Info */}
          <div className="flex flex-col gap-8">
            <div>
              <SectionLabel>Contact Details</SectionLabel>
              <SectionHeading accentLine>Come Say Hello.</SectionHeading>
            </div>

            <div className="flex flex-col gap-5">
              <div className="bg-white rounded-xl p-5 flex items-start gap-4 shadow-sm">
                <div className="w-10 h-10 bg-[#E31E24]/10 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-[#E31E24]" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#0D0D0D] mb-1">Address</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{GYM.address.full}</p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 flex items-start gap-4 shadow-sm">
                <div className="w-10 h-10 bg-[#E31E24]/10 rounded-lg flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-[#E31E24]" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#0D0D0D] mb-1">Phone</p>
                  <a href={LINKS.call} className="text-gray-600 text-sm hover:text-[#E31E24] transition-colors">
                    {GYM.phone}
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 flex items-start gap-4 shadow-sm">
                <div className="w-10 h-10 bg-[#E31E24]/10 rounded-lg flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-[#E31E24]" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#0D0D0D] mb-2">Hours</p>
                  {GYM.hours.map((h) => (
                    <p key={h.days} className="text-gray-600 text-sm">
                      <span className="font-medium">{h.days}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 flex items-start gap-4 shadow-sm">
                <div className="w-10 h-10 bg-[#E31E24]/10 rounded-lg flex items-center justify-center shrink-0">
                  <InstagramIcon size={18} className="text-[#E31E24]" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#0D0D0D] mb-1">Instagram</p>
                  <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer"
                    className="text-gray-600 text-sm hover:text-[#E31E24] transition-colors">
                    @{GYM.instagram}
                  </a>
                </div>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a href={LINKS.directions} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#E31E24] text-white font-semibold py-3 rounded-xl text-sm hover:bg-[#B71C1C] transition-colors">
                <Navigation size={16} /> Directions
              </a>
              <a href={LINKS.trialWhatsapp} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3 rounded-xl text-sm hover:bg-[#1DA851] transition-colors">
                <MessageCircle size={16} /> WhatsApp
              </a>
              <a href={LINKS.call}
                className="flex items-center justify-center gap-2 bg-[#1A1A1A] text-white font-semibold py-3 rounded-xl text-sm hover:bg-black transition-colors">
                <Phone size={16} /> Call Now
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg min-h-[400px]">
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.0!2d79.94!3d23.18!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s${encodeURIComponent(GYM.name + ", " + GYM.address.full)}!5e0!3m2!1sen!2sin!4v1`}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Awasthi Fitness Club on Google Maps"
            />
            {/* [TBC] — replace with exact embed URL from Google Maps for pin-accurate location */}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#E31E24] py-16 px-4 text-center">
        <h2 className="text-4xl text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
          Your First Session Is Free.
        </h2>
        <p className="text-red-100 mb-8 max-w-md mx-auto">
          No commitment required. Just come in, meet the trainers, and see if AFC is
          the right fit for you.
        </p>
        <a href={LINKS.trialWhatsapp} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-[#E31E24] font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-all">
          <MessageCircle size={18} />
          Book Free Trial on WhatsApp
        </a>
      </section>
    </>
  );
}
