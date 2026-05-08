import { MapPin, Phone, Clock, MessageCircle, Navigation } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import SectionHeading from "@/components/ui/SectionHeading";
import { GYM, LINKS } from "@/lib/constants";

export default function ContactSection() {
  return (
    <section id="contact" className="section-pad bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12">
        {/* Left — contact info */}
        <div className="flex flex-col gap-8">
          <div>
            <SectionLabel>Get in Touch</SectionLabel>
            <SectionHeading light accentLine>
              Find Us in Jabalpur.
            </SectionHeading>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#E31E24]/20 flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-[#E31E24]" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm mb-1">Address</p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {GYM.name}
                  <br />
                  {GYM.address.street}, {GYM.address.city}
                  <br />
                  {GYM.address.state} — {GYM.address.pin}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#E31E24]/20 flex items-center justify-center shrink-0">
                <Phone size={18} className="text-[#E31E24]" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm mb-1">Phone</p>
                <a
                  href={LINKS.call}
                  className="text-gray-400 text-sm hover:text-white transition-colors"
                >
                  {GYM.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#E31E24]/20 flex items-center justify-center shrink-0">
                <Clock size={18} className="text-[#E31E24]" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm mb-1">Hours</p>
                {GYM.hours.map((h) => (
                  <p key={h.days} className="text-gray-400 text-sm">
                    <span className="text-gray-300">{h.days}:</span> {h.time}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={LINKS.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#E31E24] hover:bg-[#B71C1C] text-white font-semibold px-5 py-3 rounded-lg transition-all text-sm"
            >
              <Navigation size={16} />
              Get Directions
            </a>
            <a
              href={LINKS.trialWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white font-semibold px-5 py-3 rounded-lg transition-all text-sm"
            >
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
            <a
              href={LINKS.call}
              className="flex items-center justify-center gap-2 border border-white/20 text-white hover:bg-white/5 font-semibold px-5 py-3 rounded-lg transition-all text-sm"
            >
              <Phone size={16} />
              Call Now
            </a>
          </div>
        </div>

        {/* Right — map embed */}
        <div className="rounded-2xl overflow-hidden bg-[#0D0D0D] min-h-[320px] md:min-h-[400px] border border-white/10">
          {/* [TBC] — replace iframe src with real Google Maps embed URL from owner */}
          <iframe
            src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58715.16!2d79.91!3d23.17!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3981af7a8a7a7a7a%3A0x0!2s${encodeURIComponent(GYM.address.full)}!5e0!3m2!1sen!2sin!4v1`}
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "400px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Awasthi Fitness Club Location"
          />
        </div>
      </div>
    </section>
  );
}
