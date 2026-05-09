"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { GYM, LINKS } from "@/lib/constants";

const navLinks = [
  { label: "Home",        href: "/"             },
  { label: "About",       href: "/about"         },
  { label: "Programs",    href: "/programs"      },
  { label: "Membership",  href: "/membership"    },
  { label: "Gallery",     href: "/gallery"       },
  { label: "Contact",     href: "/contact"       },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0D0D0D]/95 backdrop-blur-sm shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-baseline gap-2 shrink-0">
            <span
              className="text-3xl text-[#E31E24] leading-none"
              style={{ fontFamily: "var(--font-display)" }}
            >
              AFC
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-white text-[9px] sm:text-[10px] font-bold tracking-[0.15em] uppercase">
                Awasthi
              </span>
              <span className="text-white text-[9px] sm:text-[10px] font-bold tracking-[0.15em] uppercase">
                Fitness Club
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-gray-300 hover:text-white transition-colors font-medium"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={LINKS.call}
              className="flex items-center gap-1.5 text-sm text-gray-300 hover:text-white transition-colors"
            >
              <Phone size={14} />
              <span>Call</span>
            </a>
            <a
              href={LINKS.trialWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#E31E24] hover:bg-[#B71C1C] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all hover:-translate-y-0.5"
            >
              <MessageCircle size={14} />
              Free Trial
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          {/* Drawer */}
          <div className="absolute inset-y-0 right-0 w-72 bg-[#0D0D0D] flex flex-col p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <span
                className="text-2xl text-[#E31E24]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                AFC
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-white hover:text-[#E31E24] transition-colors p-1"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            <nav className="flex flex-col gap-1 flex-1">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-gray-300 hover:text-white hover:bg-white/5 px-3 py-3 rounded-lg transition-colors text-base font-medium"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 pt-6 border-t border-white/10">
              <a
                href={LINKS.call}
                className="flex items-center justify-center gap-2 border border-white/20 text-white py-3 rounded-lg font-semibold text-sm hover:bg-white/5 transition-colors"
              >
                <Phone size={16} /> Call Us
              </a>
              <a
                href={LINKS.trialWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#E31E24] text-white py-3 rounded-lg font-semibold text-sm hover:bg-[#B71C1C] transition-colors"
              >
                <MessageCircle size={16} /> Book Free Trial
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
