"use client";

import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          backgroundColor: "var(--cream)",
          fontFamily: "var(--font-dm-sans)",
          color: "var(--brown-light)",
          fontSize: "14px",
          letterSpacing: "0.08em",
        }}
      >
        [ zdjęcie sali ]
      </div>
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 text-center px-6 max-w-[800px] mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="font-bold text-white leading-tight"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(40px, 6vw, 72px)",
          }}
        >
          Poczuj harmonię ciała i duszy przez dźwięk
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="font-light mt-6"
          style={{
            fontFamily: "var(--font-dm-sans)",
            fontSize: "20px",
            color: "rgba(255,255,255,0.75)",
          }}
        >
          Sesje sound healingu i pracy z energią · Łowicz, ul. Kozia
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="https://booksy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full text-white font-medium text-[16px] transition-colors duration-300"
            style={{
              fontFamily: "var(--font-dm-sans)",
              backgroundColor: "var(--brown-main)",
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
            Zarezerwuj sesję
          </a>

          <a
            href="/o-mnie"
            className="px-8 py-4 rounded-full text-white text-[16px] transition-colors duration-300"
            style={{
              fontFamily: "var(--font-dm-sans)",
              border: "2px solid rgba(255,255,255,0.7)",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.backgroundColor =
                "rgba(255,255,255,0.10)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.backgroundColor = "transparent")
            }
          >
            Dowiedz się więcej
          </a>
        </motion.div>
      </div>
    </section>
  );
}

const reviews = [
  {
    quote:
      "Niesamowite przeżycie — wyszłam zupełnie odmieniona i spokojniejsza niż od lat.",
    initials: "A.K.",
  },
  {
    quote:
      "Polecam każdemu, kto szuka prawdziwego spokoju i regeneracji. Wróciłam już trzy razy.",
    initials: "M.W.",
  },
  {
    quote:
      "Krystyna ma niezwykły dar. Sesja z misami to coś, czego nie da się opisać — trzeba poczuć.",
    initials: "J.N.",
  },
];

function SectionOpinie() {
  return (
    <section
      className="py-24"
      style={{ backgroundColor: "var(--warm-white)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center font-bold"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(36px, 4vw, 48px)",
            color: "var(--text-dark)",
          }}
        >
          Co mówią klienci
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {reviews.map(({ quote, initials }, i) => (
            <motion.div
              key={initials}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              style={{
                backgroundColor: "white",
                border: "1px solid rgba(122,78,49,0.20)",
                borderRadius: "16px",
                padding: "32px",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "14px",
                  color: "var(--brown-main)",
                  letterSpacing: "0.15em",
                }}
              >
                ★★★★★
              </p>
              <p
                className="mt-4 leading-relaxed"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "17px",
                  fontStyle: "italic",
                  color: "rgba(26,19,17,0.75)",
                }}
              >
                &ldquo;{quote}&rdquo;
              </p>
              <p
                className="mt-6 font-medium"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "14px",
                  color: "rgba(26,19,17,0.40)",
                }}
              >
                — {initials}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBanner() {
  return (
    <section
      className="py-20 text-center"
      style={{ backgroundColor: "var(--brown-main)" }}
    >
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h2
            className="font-bold text-white"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(36px, 4vw, 52px)",
            }}
          >
            Gotowa/y na przemianę?
          </h2>
          <p
            className="mt-4 font-light"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "20px",
              color: "rgba(255,255,255,0.70)",
            }}
          >
            Zarezerwuj swoją sesję już dziś — ilość miejsc ograniczona
          </p>
          <a
            href="https://booksy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 px-10 py-4 rounded-full font-medium text-[16px] transition-all duration-300"
            style={{
              fontFamily: "var(--font-dm-sans)",
              backgroundColor: "var(--warm-white)",
              color: "var(--brown-main)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.backgroundColor = "white";
              el.style.boxShadow = "0 8px 24px rgba(0,0,0,0.18)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.backgroundColor = "var(--warm-white)";
              el.style.boxShadow = "none";
            }}
          >
            Zarezerwuj przez Booksy
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <main>
      <Hero />
      <SectionOpinie />
      <CtaBanner />
    </main>
  );
}
