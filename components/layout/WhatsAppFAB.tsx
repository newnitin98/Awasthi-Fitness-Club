"use client";

import { MessageCircle } from "lucide-react";
import { LINKS } from "@/lib/constants";

export default function WhatsAppFAB() {
  return (
    <a
      href={LINKS.trialWhatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-4 z-50 md:bottom-8 md:right-6 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-xl hover:bg-[#1DA851] transition-all hover:scale-105 whatsapp-pulse"
    >
      <MessageCircle size={20} fill="white" />
      <span className="text-sm font-semibold hidden sm:block">Chat with us</span>
    </a>
  );
}
