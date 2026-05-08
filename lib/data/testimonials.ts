export interface Testimonial {
  id: number;
  name: string;
  role: string;
  initials: string;
  rating: number;
  text: string;
  duration: string;
  verified: boolean;
}

/* Placeholder testimonials — replace with real Google reviews from the 158 existing reviews */
export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "[Member Name]",           // [TBC] — pick from Google reviews
    role: "Working Professional",
    initials: "MN",
    rating: 5,
    text: "I joined AFC 6 months ago as a complete beginner. Today I've lost 12kg and I feel stronger than I ever have. The trainers here actually care about your progress — they push you on the hard days and guide you on the rest. Best decision I've made.",
    duration: "6 months member",
    verified: true,
  },
  {
    id: 2,
    name: "[Member Name]",           // [TBC]
    role: "Competitive Powerlifter",
    initials: "AK",
    rating: 5,
    text: "Best powerlifting setup in Jabalpur, hands down. The coaches are knowledgeable, the platform is solid, and the environment is serious but welcoming. I competed in my first meet after training here for a year. AFC made it happen.",
    duration: "1 year member",
    verified: true,
  },
  {
    id: 3,
    name: "[Member Name]",           // [TBC]
    role: "Female Member · Student",
    initials: "PR",
    rating: 5,
    text: "I was nervous about joining a gym. AFC made me feel completely welcome from day one. The trainers are professional, the facility is clean, and the community is amazing. As a woman, I never felt out of place here. Highly recommend.",
    duration: "8 months member",
    verified: true,
  },
  {
    id: 4,
    name: "[Member Name]",           // [TBC]
    role: "CrossFit Member",
    initials: "RS",
    rating: 5,
    text: "Been doing CrossFit at AFC for over a year now. The WODs are programmed well, the coaching is excellent, and the community keeps you accountable. If you want real results and real fitness, this is the place in Jabalpur.",
    duration: "14 months member",
    verified: true,
  },
  {
    id: 5,
    name: "[Member Name]",           // [TBC]
    role: "Working Professional",
    initials: "VP",
    rating: 5,
    text: "AFC has been my second home for 3 years. The trainers know your name, remember your goals, and push you accordingly. This is what gym culture should look like — no ego, just progress.",
    duration: "3 years member",
    verified: true,
  },
  {
    id: 6,
    name: "[Member Name]",           // [TBC]
    role: "Beginner → Intermediate",
    initials: "SM",
    rating: 5,
    text: "Started the beginner program with zero experience. Within 3 months, my confidence and strength improved dramatically. The trainer was patient and incredibly supportive. Awasthi Fitness Club is genuinely the best gym I've been to.",
    duration: "5 months member",
    verified: true,
  },
];
