import { Check, MessageCircle } from "lucide-react";
import { type Plan } from "@/lib/data/plans";
import { LINKS } from "@/lib/constants";

interface Props {
  plan: Plan;
}

export default function MembershipPlanCard({ plan }: Props) {
  return (
    <div
      className={`relative rounded-2xl flex flex-col transition-all duration-200 ${
        plan.popular
          ? "bg-[#E31E24] text-white shadow-2xl scale-105 z-10"
          : "bg-white text-[#0D0D0D] border border-gray-200 shadow-md hover:shadow-xl"
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-[#0D0D0D] text-white text-xs font-bold px-4 py-1.5 rounded-full tracking-wide uppercase">
            Most Popular
          </span>
        </div>
      )}

      <div className="p-8 flex flex-col gap-6 flex-1">
        <div>
          <h3
            className={`text-3xl mb-1 ${plan.popular ? "text-white" : "text-[#0D0D0D]"}`}
            style={{ fontFamily: "var(--font-display)" }}
          >
            {plan.name}
          </h3>
          <p className={`text-sm ${plan.popular ? "text-red-100" : "text-gray-500"}`}>
            {plan.duration}
          </p>
        </div>

        <div>
          <span
            className={`text-5xl font-bold ${plan.popular ? "text-white" : "text-[#E31E24]"}`}
            style={{ fontFamily: "var(--font-display)" }}
          >
            {plan.price}
          </span>
          <span
            className={`text-sm ml-2 ${plan.popular ? "text-red-100" : "text-gray-500"}`}
          >
            {plan.priceNote}
          </span>
        </div>

        <ul className="flex flex-col gap-3 flex-1">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm">
              <Check
                size={16}
                className={`mt-0.5 shrink-0 ${plan.popular ? "text-white" : "text-[#E31E24]"}`}
              />
              <span className={plan.popular ? "text-red-50" : "text-gray-700"}>{f}</span>
            </li>
          ))}
        </ul>

        <a
          href={LINKS.membershipWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center justify-center gap-2 w-full py-3 rounded-lg font-semibold transition-all text-center ${
            plan.popular
              ? "bg-white text-[#E31E24] hover:bg-gray-100"
              : "bg-[#E31E24] text-white hover:bg-[#B71C1C]"
          }`}
        >
          <MessageCircle size={16} />
          {plan.cta}
        </a>
      </div>
    </div>
  );
}
