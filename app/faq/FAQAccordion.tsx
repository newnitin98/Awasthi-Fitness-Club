"use client";

import { useState } from "react";
import { faqs } from "@/lib/data/faq";
import { ChevronDown } from "lucide-react";

export default function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-3">
      {faqs.map((faq) => (
        <div
          key={faq.id}
          className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
        >
          <button
            onClick={() => setOpen(open === faq.id ? null : faq.id)}
            className="w-full flex items-center justify-between gap-4 p-5 text-left"
            aria-expanded={open === faq.id}
          >
            <span className="font-semibold text-[#0D0D0D] text-sm md:text-base">
              {faq.question}
            </span>
            <ChevronDown
              size={18}
              className={`text-[#E31E24] shrink-0 transition-transform duration-200 ${
                open === faq.id ? "rotate-180" : ""
              }`}
            />
          </button>
          {open === faq.id && (
            <div className="px-5 pb-5">
              <p className="text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                {faq.answer}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
