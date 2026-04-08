"use client";

import Link from "next/link";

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

export default function Footer() {
  return (
    <footer
      className="py-12"
      style={{ backgroundColor: "var(--text-dark)" }}
    >
      <div
        className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between items-center gap-6"
      >
        <p
          style={{
            fontFamily: "var(--font-dm-sans)",
            fontSize: "15px",
            color: "rgba(255,255,255,0.60)",
          }}
        >
          © 2025 Krystyna Perkowska · Sound Healing · Łowicz
        </p>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 border-r border-white/20 pr-6">
            <a
              href="#"
              aria-label="Facebook"
              className="text-white/60 hover:text-white transition-colors duration-200"
            >
              <FacebookIcon size={18} />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="text-white/60 hover:text-white transition-colors duration-200"
            >
              <InstagramIcon size={18} />
            </a>
          </div>

          <Link
            href="/polityka"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "14px",
              color: "rgba(255,255,255,0.60)",
              transition: "color 200ms",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "rgba(255,255,255,0.60)")
            }
          >
            Polityka prywatności
          </Link>
          <a
            href="https://booksy.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "14px",
              color: "rgba(255,255,255,0.60)",
              transition: "color 200ms",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "rgba(255,255,255,0.60)")
            }
          >
            Booksy
          </a>
        </div>
      </div>
    </footer>
  );
}
