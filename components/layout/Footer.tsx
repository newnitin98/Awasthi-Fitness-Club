import { MapPin, Phone, Clock } from "lucide-react";
import InstagramIcon from "@/components/ui/InstagramIcon";
import { GYM, LINKS } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#0D0D0D] text-gray-400">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div>
            <span
              className="text-4xl text-[#E31E24] block"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {GYM.shortName}
            </span>
            <p className="text-white text-sm font-semibold mt-1">{GYM.name}</p>
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            {GYM.description}
          </p>
          <a
            href={LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <InstagramIcon size={16} />
            @{GYM.instagram}
          </a>
        </div>

        {/* Quick links */}
        <div>
          <h4
            className="text-white text-lg mb-5"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Quick Links
          </h4>
          <ul className="flex flex-col gap-2 text-sm">
            {[
              ["About Us",    "/about"        ],
              ["Programs",    "/programs"     ],
              ["Membership",  "/membership"   ],
              ["Gallery",     "/gallery"      ],
              ["Testimonials","/testimonials" ],
              ["FAQ",         "/faq"          ],
              ["Contact",     "/contact"      ],
            ].map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4
            className="text-white text-lg mb-5"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Find Us
          </h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-[#E31E24] mt-0.5 shrink-0" />
              <span>{GYM.address.full}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone size={16} className="text-[#E31E24] mt-0.5 shrink-0" />
              <a href={LINKS.call} className="hover:text-white transition-colors">
                {GYM.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={16} className="text-[#E31E24] mt-0.5 shrink-0" />
              <div>
                {GYM.hours.map((h) => (
                  <div key={h.days}>
                    <span className="text-gray-300">{h.days}:</span>{" "}
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
            </li>
          </ul>

          <a
            href={LINKS.trialWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 bg-[#E31E24] text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-[#B71C1C] transition-colors"
          >
            Book Free Trial →
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
          <span>© {year} {GYM.name}. All rights reserved.</span>
          <span className="text-gray-700">
            {GYM.address.street}, {GYM.address.city}, {GYM.address.state}{" "}
            {GYM.address.pin}
          </span>
        </div>
      </div>
    </footer>
  );
}
