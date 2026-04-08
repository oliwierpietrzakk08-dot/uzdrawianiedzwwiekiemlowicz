"use client";

import { useEffect, useState } from "react";
import { useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const FacebookIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const navLinks = [
  { label: "O mnie", href: "/o-mnie" },
  { 
    label: "Usługi", 
    href: "/uslugi",
    dropdown: [
      { label: "Indywidualna sesja sound healingu", href: "/uslugi/sesja-indywidualna" },
      { label: "Sesja grupowa / warsztat", href: "/uslugi/sesja-grupowa" },
      { label: "Taki razec duchowy", href: "/uslugi/taki-razec" }
    ]
  },
  { label: "Sprzęt", href: "/sprzet" },
  { label: "Kontakt", href: "/kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 50));
    return unsub;
  }, [scrollY]);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled
          ? "rgba(250,248,244,0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        {/* Logo and Name */}
        <Link href="/" className="flex items-center gap-3 relative z-10 transition-opacity hover:opacity-80">
          <Image 
            src="/Logouzdrawianie.png" 
            alt="Logo Uzdrawianie Dźwiękiem" 
            width={48} 
            height={48} 
            className="object-contain"
          />
          <span
            className="text-[28px] tracking-wide mt-1 transition-colors duration-300"
            style={{
              fontFamily: "var(--font-anton)",
              color: scrolled ? "var(--brown-main)" : "white",
            }}
          >
            Krystyna Perkowska
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <div 
              key={link.label} 
              className="relative group"
              onMouseEnter={() => link.dropdown && setDropdownOpen(true)}
              onMouseLeave={() => link.dropdown && setDropdownOpen(false)}
            >
              <Link
                href={link.href}
                className="text-[15px] font-medium transition-colors duration-200 hover:opacity-70 flex items-center gap-1 py-4"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  color: scrolled ? "var(--text-dark)" : "rgba(255,255,255,0.9)",
                }}
              >
                {link.label}
              </Link>
              
              {/* Dropdown desktop */}
              {link.dropdown && (
                <div 
                  className={`absolute top-full left-0 bg-white shadow-xl rounded-xl py-3 px-2 min-w-[260px] transition-all duration-300 transform origin-top ${dropdownOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}
                  style={{ border: "1px solid rgba(44,31,20,0.05)" }}
                >
                  {link.dropdown.map(sub => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      className="block px-4 py-2.5 text-[14px] text-gray-800 hover:bg-[var(--cream)] rounded-lg transition-colors duration-200"
                      style={{ fontFamily: "var(--font-dm-sans)" }}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Socials & CTA */}
          <div className="flex items-center gap-4 border-l pl-6 transition-colors duration-300" style={{ borderColor: scrolled ? "rgba(44,31,20,0.1)" : "rgba(255,255,255,0.2)" }}>
            <a href="#" aria-label="Facebook" className="hover:opacity-70 transition-opacity" style={{ color: scrolled ? "var(--text-dark)" : "white" }}>
               <FacebookIcon size={20} />
            </a>
            <a href="#" aria-label="Instagram" className="hover:opacity-70 transition-opacity" style={{ color: scrolled ? "var(--text-dark)" : "white" }}>
               <InstagramIcon size={20} />
            </a>

            <a
              href="https://booksy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-5 py-2 rounded-full text-[15px] font-medium transition-colors duration-300"
              style={{
                fontFamily: "var(--font-dm-sans)",
                backgroundColor: "var(--brown-main)",
                color: "white",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.backgroundColor =
                  "var(--brown-dark)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.backgroundColor =
                  "var(--brown-main)")
              }
            >
              Zarezerwuj
            </a>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 transition-colors duration-300 relative z-10"
          style={{ color: scrolled || mobileOpen ? "var(--text-dark)" : "white" }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Otwórz menu"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300 absolute top-0 left-0 right-0"
        style={{
          maxHeight: mobileOpen ? "500px" : "0px",
          backgroundColor: "rgba(250,248,244,0.98)",
          backdropFilter: "blur(12px)",
          paddingTop: mobileOpen ? "80px" : "0px",
          boxShadow: mobileOpen ? "0 4px 12px rgba(0,0,0,0.05)" : "none",
        }}
      >
        <div className="flex flex-col px-6 pb-8 pt-2 gap-5">
          {navLinks.map((link) => (
            <div key={link.label} className="flex flex-col gap-3">
              <Link
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[18px] font-medium transition-opacity hover:opacity-70"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  color: "var(--text-dark)",
                }}
              >
                {link.label}
              </Link>
              {link.dropdown && (
                <div className="flex flex-col gap-3 pl-4 border-l-2 border-[var(--cream)] ml-2">
                  {link.dropdown.map(sub => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-[15px] font-light transition-opacity hover:opacity-70 text-gray-600"
                      style={{ fontFamily: "var(--font-dm-sans)" }}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          
          <div className="flex items-center gap-5 mt-2">
            <a href="#" aria-label="Facebook" className="hover:opacity-70 text-[var(--text-dark)]">
               <FacebookIcon size={24} />
            </a>
            <a href="#" aria-label="Instagram" className="hover:opacity-70 text-[var(--text-dark)]">
               <InstagramIcon size={24} />
            </a>
          </div>

          <a
            href="https://booksy.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="self-start mt-2 px-6 py-3 rounded-full text-[16px] font-medium"
            style={{
              fontFamily: "var(--font-dm-sans)",
              backgroundColor: "var(--brown-main)",
              color: "white",
            }}
          >
            Zarezerwuj sesję
          </a>
        </div>
      </div>
    </nav>
  );
}
