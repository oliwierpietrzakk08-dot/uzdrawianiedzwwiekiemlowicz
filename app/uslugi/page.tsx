"use client";

import { motion } from "framer-motion";
import { Music, Users, Sparkles } from "lucide-react";
import Link from "next/link";

const services = [
  {
    Icon: Music,
    title: "Indywidualna sesja sound healingu",
    desc: "Sesja jeden na jeden z misami tybetańskimi, gongami i dzwonami. Głęboki relaks i regeneracja dla ciała i umysłu.",
    badge: "60–90 minut",
  },
  {
    Icon: Users,
    title: "Sesja grupowa / warsztat",
    desc: "Grupowe doświadczenie dźwięku dla 2–6 osób. Idealne dla par, przyjaciół i małych grup.",
    badge: "90 minut",
  },
  {
    Icon: Sparkles,
    title: "Taki razec duchowy",
    desc: "Praca z energią i polem duchowym. Sesja wspierająca głębszą transformację i wewnętrzną równowagę.",
    badge: "czas indywidualny",
  },
];

export default function UslugiPage() {
  return (
    <main className="pt-20">
      <section
        className="py-24 min-h-screen"
        style={{ backgroundColor: "var(--warm-white)" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center"
          >
            <h1
              className="font-bold"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(36px, 4vw, 48px)",
                color: "var(--text-dark)",
              }}
            >
              Co oferuję
            </h1>
            <p
              className="mt-3"
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: "18px",
                color: "rgba(26,19,17,0.5)",
              }}
            >
              Każda sesja jest dostosowana do Twoich potrzeb
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {services.map(({ Icon, title, desc, badge }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                whileHover={{ y: -4 }}
                style={{
                  backgroundColor: "white",
                  border: "1px solid rgba(122,78,49,0.15)", /* subtle richer border */
                  borderRadius: "16px",
                  padding: "32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                  transition: "box-shadow 300ms",
                }}
                onHoverStart={(e) => {
                  (e.target as HTMLElement).style.boxShadow =
                    "0 8px 24px rgba(0,0,0,0.10)";
                }}
                onHoverEnd={(e) => {
                  (e.target as HTMLElement).style.boxShadow =
                    "0 1px 3px rgba(0,0,0,0.04)";
                }}
              >
                <Icon size={32} style={{ color: "var(--brown-main)" }} />
                <h3
                  className="mt-5 font-bold"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "22px",
                    color: "var(--text-dark)",
                    lineHeight: 1.3,
                  }}
                >
                  {title}
                </h3>
                <p
                  className="mt-3 font-light leading-relaxed flex-1"
                  style={{
                    fontFamily: "var(--font-dm-sans)",
                    fontSize: "15px",
                    color: "rgba(26,19,17,0.72)",
                  }}
                >
                  {desc}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span
                    className="px-3 py-1 rounded-full font-medium"
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      fontSize: "13px",
                      backgroundColor: "var(--cream)",
                      color: "var(--brown-dark)",
                    }}
                  >
                    {badge}
                  </span>
                  <a
                    href="https://booksy.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium transition-opacity hover:opacity-60"
                    style={{
                      fontFamily: "var(--font-dm-sans)",
                      fontSize: "15px",
                      color: "var(--brown-main)",
                    }}
                  >
                    Zarezerwuj →
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
