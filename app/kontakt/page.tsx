"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function KontaktPage() {
  const contactItems = [
    { Icon: MapPin, text: "ul. Kozia, Łowicz" },
    { Icon: Phone, text: "797 124 446" },
    { Icon: Mail, text: "[email — do uzupełnienia]" },
    { Icon: Clock, text: "Sesje: pon–sob, godz. do ustalenia" },
  ];

  return (
    <main className="pt-20">
      <section
        className="py-24 min-h-screen"
        style={{ backgroundColor: "var(--cream)" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="font-bold"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(36px, 4vw, 48px)",
              color: "var(--text-dark)",
            }}
          >
            Znajdź mnie w Łowiczu
          </motion.h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 items-start">
            {/* Lewa — dane kontaktowe */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            >
              <div className="flex flex-col">
                {contactItems.map(({ Icon, text }) => (
                  <div key={text} className="flex items-start gap-3 mt-5">
                    <Icon
                      size={20}
                      style={{ color: "var(--brown-main)", flexShrink: 0, marginTop: "2px" }}
                      aria-hidden="true"
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-dm-sans)",
                        fontSize: "17px",
                        color: "rgba(26,19,17,0.80)",
                      }}
                    >
                      {text}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="mt-8"
                style={{ borderTop: "1px solid rgba(122,78,49,0.30)" }}
              />

              <a
                href="https://booksy.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-8 px-7 py-3 rounded-full font-medium text-white transition-colors duration-300"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  backgroundColor: "var(--brown-main)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "var(--brown-dark)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "var(--brown-main)")
                }
              >
                Zarezerwuj przez Booksy
              </a>
            </motion.div>

            {/* Prawa — mapa */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            >
              <iframe
                src="https://maps.google.com/maps?q=ul.+Kozia,+%C5%81owicz,+Poland&hl=pl&z=16&output=embed"
                className="rounded-2xl w-full border-0"
                style={{ aspectRatio: "4/3" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokalizacja gabinetu — ul. Kozia, Łowicz"
                aria-label="Mapa Google — ul. Kozia, Łowicz"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
