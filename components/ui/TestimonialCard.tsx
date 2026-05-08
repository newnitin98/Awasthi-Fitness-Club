import { Star } from "lucide-react";
import { type Testimonial } from "@/lib/data/testimonials";

interface Props {
  testimonial: Testimonial;
}

const gradients = [
  "from-[#E31E24] to-[#B71C1C]",
  "from-[#1A1A1A] to-[#3D3D3D]",
  "from-[#B71C1C] to-[#E31E24]",
  "from-[#3D3D3D] to-[#1A1A1A]",
  "from-[#E31E24] to-[#3D3D3D]",
  "from-[#0D0D0D] to-[#1A1A1A]",
];

export default function TestimonialCard({ testimonial }: Props) {
  const gradient = gradients[testimonial.id % gradients.length];
  return (
    <div className="card-hover bg-white rounded-xl p-6 shadow-md border border-gray-100 flex flex-col gap-4">
      {/* Stars */}
      <div className="flex gap-0.5">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={14} fill="#F5A623" color="#F5A623" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-gray-700 text-sm leading-relaxed flex-1 italic">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-sm font-bold shrink-0`}
        >
          {testimonial.initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-[#0D0D0D]">{testimonial.name}</p>
          <p className="text-xs text-gray-500">{testimonial.role} · {testimonial.duration}</p>
        </div>
        {testimonial.verified && (
          <span className="ml-auto text-[10px] bg-green-50 text-green-600 px-2 py-0.5 rounded-full border border-green-100 shrink-0">
            ✓ Google
          </span>
        )}
      </div>
    </div>
  );
}
