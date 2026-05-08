export interface Program {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  level: string;
  schedule: string;
  coach: string;
  highlights: string[];
  color: string;
}

export const programs: Program[] = [
  {
    id: "crossfit",
    slug: "crossfit",
    title: "CrossFit",
    tagline: "Functional. Fast. Intense.",
    description:
      "Build real-world strength and conditioning through constantly varied, high-intensity functional movements. Every session is different — and every session counts.",
    icon: "Zap",
    level: "All levels",
    schedule: "[TBC — confirm with owner]",
    coach: "[TBC]",
    highlights: ["Daily WODs", "Coached every session", "Scalable for all fitness levels", "Community-driven training"],
    color: "#E31E24",
  },
  {
    id: "powerlifting",
    slug: "powerlifting",
    title: "Powerlifting",
    tagline: "Squat. Bench. Deadlift.",
    description:
      "Train the three big lifts with expert coaching and structured programming. Whether you're chasing a personal record or preparing for competition, we build serious strength here.",
    icon: "Trophy",
    level: "Intermediate / Advanced",
    schedule: "[TBC]",
    coach: "[TBC]",
    highlights: ["Squat, Bench, Deadlift focus", "Competition prep available", "Periodized programming", "Dedicated lifting platforms"],
    color: "#B71C1C",
  },
  {
    id: "weight-training",
    slug: "weight-training",
    title: "Weight Training",
    tagline: "Classic. Effective. Proven.",
    description:
      "Traditional bodybuilding-style training with full free weight and machine setup. Build muscle, improve posture, and transform your physique at your own pace.",
    icon: "Dumbbell",
    level: "All levels",
    schedule: "Open gym access",
    coach: "[TBC]",
    highlights: ["Full free weight zone", "Machines & cables", "Guided training available", "Flexible timings"],
    color: "#3D3D3D",
  },
  {
    id: "personal-training",
    slug: "personal-training",
    title: "Personal Training",
    tagline: "Your Goal. Your Program.",
    description:
      "One-on-one attention from a certified trainer who builds your program around your specific goals, schedule, and fitness level. Fastest path to real results.",
    icon: "Target",
    level: "All levels",
    schedule: "[TBC — flexible timing]",
    coach: "[TBC]",
    highlights: ["Customized programming", "1-on-1 coaching", "Nutrition guidance included", "Progress tracking"],
    color: "#E31E24",
  },
  {
    id: "womens-fitness",
    slug: "womens-fitness",
    title: "Women's Fitness",
    tagline: "Strong. Confident. You.",
    description:
      "A welcoming, judgment-free space designed for women. Strength training, cardio, flexibility, and confidence — everything you need to feel your best.",
    icon: "Heart",
    level: "All levels",
    schedule: "[TBC — dedicated batch]",
    coach: "[TBC]",
    highlights: ["Dedicated women's sessions", "Safe & inclusive environment", "Strength + cardio + flexibility", "Expert female-friendly coaching"],
    color: "#E31E24",
  },
  {
    id: "beginner-program",
    slug: "beginner-program",
    title: "Beginner Program",
    tagline: "Your First Step. Our Full Support.",
    description:
      "New to the gym? Perfect. Our beginner program walks you through everything — form, technique, nutrition basics, and building the habit — so you start strong and stay consistent.",
    icon: "Star",
    level: "Beginner",
    schedule: "[TBC]",
    coach: "[TBC]",
    highlights: ["Form & technique focused", "Trainer guidance from day 1", "Nutrition basics included", "30-day structured start"],
    color: "#3D3D3D",
  },
];
