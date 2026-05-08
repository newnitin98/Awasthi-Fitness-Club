import { type Program } from "@/lib/data/programs";
import { ArrowRight, Zap, Trophy, Dumbbell, Target, Heart, Star } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Zap,
  Trophy,
  Dumbbell,
  Target,
  Heart,
  Star,
};

interface Props {
  program: Program;
}

export default function ProgramCard({ program }: Props) {
  const Icon = iconMap[program.icon] ?? Dumbbell;
  return (
    <div className="card-hover rounded-xl border border-[#2A2A2A] bg-[#1A1A1A] p-6 flex flex-col gap-4">
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: `${program.color}20` }}
      >
        <Icon size={24} color={program.color} />
      </div>

      <div>
        <h3
          className="text-2xl text-white mb-1"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {program.title}
        </h3>
        <p className="text-xs font-semibold text-[#E31E24] uppercase tracking-wider">
          {program.tagline}
        </p>
      </div>

      <p className="text-gray-400 text-sm leading-relaxed flex-1">
        {program.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {program.highlights.slice(0, 3).map((h) => (
          <span
            key={h}
            className="text-xs bg-white/5 text-gray-400 px-2 py-1 rounded-full border border-white/10"
          >
            {h}
          </span>
        ))}
      </div>

      <a
        href={`/programs/${program.slug}`}
        className="inline-flex items-center gap-1 text-sm font-semibold text-[#E31E24] hover:gap-2 transition-all"
      >
        Learn More <ArrowRight size={14} />
      </a>
    </div>
  );
}
