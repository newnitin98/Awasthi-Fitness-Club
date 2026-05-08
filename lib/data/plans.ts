export interface Plan {
  id: string;
  name: string;
  duration: string;
  price: string;
  priceNote: string;
  features: string[];
  popular: boolean;
  cta: string;
}

export const plans: Plan[] = [
  {
    id: "monthly",
    name: "Monthly",
    duration: "1 Month",
    price: "₹XXX",        // [TBC] — replace with real price
    priceNote: "per month",
    features: [
      "Full gym access",
      "All group classes",
      "Locker room access",
      "Trainer guidance",
    ],
    popular: false,
    cta: "WhatsApp to Join",
  },
  {
    id: "quarterly",
    name: "Quarterly",
    duration: "3 Months",
    price: "₹X,XXX",      // [TBC]
    priceNote: "per quarter",
    features: [
      "Full gym access",
      "All group classes",
      "Locker room access",
      "Trainer guidance",
      "1 Personal Training session",
      "Diet consultation",
    ],
    popular: true,
    cta: "WhatsApp to Join",
  },
  {
    id: "annual",
    name: "Annual",
    duration: "12 Months",
    price: "₹X,XXX",      // [TBC]
    priceNote: "per year · best value",
    features: [
      "Full gym access",
      "All group classes",
      "Locker room access",
      "Trainer guidance",
      "3 Personal Training sessions",
      "Diet & nutrition plan",
      "Body composition analysis",
    ],
    popular: false,
    cta: "WhatsApp to Join",
  },
];
