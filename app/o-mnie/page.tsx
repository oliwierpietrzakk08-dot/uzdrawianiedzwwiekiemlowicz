"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Heart, MapPin } from "lucide-react";

export default function OMniePage() {
  const highlights = [
    { Icon: ShieldCheck, text: "Certyfikowana terapeutka sound healingu" },
    { Icon: Heart, text: "Indywidualne podejście — małe grupy i sesje 1:1" },
    { Icon: MapPin, text: "Łowicz, ul. Kozia — zapraszam do gabinetu" },
  ];

  return (
    <main className="pt-20">
      <section
        className="py-24 min-h-screen"
        style={{ backgroundColor: "var(--cream)" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Lewa: placeholder zdjęcia */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="rounded-2xl flex items-center justify-center relative overflow-hidden"
            style={{
              aspectRatio: "3/4",
              backgroundColor: "rgba(122,78,49,0.15)", /* richer placeholder color based on new brown-main */
              fontFamily: "var(--font-dm-sans)",
              color: "var(--brown-main)",
              fontSize: "14px",
              letterSpacing: "0.08em",
            }}
          >
            [ zdjęcie Krystyny ]
          </motion.div>

          {/* Prawa: tekst */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          >
            <h1
              className="font-bold leading-tight"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(36px, 4vw, 48px)",
                color: "var(--text-dark)",
              }}
            >
              Cześć, jestem Krystyna
            </h1>

            <p
              className="mt-6 font-light leading-relaxed"
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: "18px",
                color: "rgba(26,19,17,0.8)",
              }}
            >
              Jestem terapeutką sound healingu i praktykiem taki razec duchowego
              z Łowicza. Od lat pomagam ludziom odnaleźć wewnętrzny spokój poprzez
              moc dźwięku i wibracji — bez żargonu, bez przepychu. Po prostu głęboki
              relaks i regeneracja, których potrzebuje każdy z nas.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              {highlights.map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <Icon
                    size={20}
                    style={{ color: "var(--brown-main)", flexShrink: 0 }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      fontSize: "16px",
                      color: "rgba(26,19,17,0.7)",
                    }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
