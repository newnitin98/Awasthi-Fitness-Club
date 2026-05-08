import { Star } from "lucide-react";
import { GYM } from "@/lib/constants";

const stats = [
  { icon: "⭐", value: `${GYM.rating}★`,      label: "Google Rating"     },
  { icon: "👥", value: `${GYM.reviewCount}+`, label: "Reviews"           },
  { icon: "🗓️", value: `${GYM.founded}`,      label: "Est. Year"         },
  { icon: "🏆", value: "22+ Yrs",             label: "In Business"       },
  { icon: "⚡", value: "Unisex",              label: "Gym"               },
  { icon: "📍", value: "2",                   label: "Jabalpur Branches" },
  { icon: "🏋️", value: "CrossFit",            label: "+ Powerlifting"    },
];

export default function TrustStrip() {
  return (
    <section
      id="trust"
      className="bg-[#1A1A1A] border-y border-[#2A2A2A] overflow-hidden"
    >
      {/* Duplicate the list for seamless loop */}
      <div className="flex marquee-track" aria-hidden>
        {[...stats, ...stats].map((s, i) => (
          <div
            key={i}
            className="flex items-center gap-3 px-8 py-4 border-r border-white/5 shrink-0"
          >
            <span className="text-xl">{s.icon}</span>
            <div className="whitespace-nowrap">
              <span className="text-white font-bold text-sm">{s.value}</span>
              <span className="text-gray-500 text-xs ml-1">{s.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
