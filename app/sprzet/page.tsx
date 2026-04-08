"use client";

import { motion } from "framer-motion";

function PlaceholderImg({
  label,
  style,
  className,
}: {
  label: string;
  style?: React.CSSProperties;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl flex items-center justify-center ${className ?? ""}`}
      style={{
        backgroundColor: "rgba(122,78,49,0.15)", /* subtle brown-main */
        fontFamily: "var(--font-dm-sans)",
        color: "var(--brown-main)",
        fontSize: "13px",
        letterSpacing: "0.08em",
        ...style,
      }}
    >
      {label}
    </div>
  );
}

export default function SprzetPage() {
  return (
    <main className="pt-20">
      <section
        className="py-24 min-h-screen"
        style={{ backgroundColor: "var(--cream)" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1
              className="font-bold"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(36px, 4vw, 48px)",
                color: "var(--text-dark)",
              }}
            >
              Instrumenty, którymi pracuję
            </h1>
            <p
              className="mt-3"
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: "18px",
                color: "rgba(26,19,17,0.5)",
              }}
            >
              Starannie dobrane narzędzia do każdej sesji
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4"
          >
             <PlaceholderImg
              label="[ misy tybetańskie ]"
              className="md:col-span-2"
              style={{ aspectRatio: "16/9" }}
            />
            <PlaceholderImg
              label="[ gong ]"
              style={{ aspectRatio: "1/1" }}
            />
            <PlaceholderImg
              label="[ dzwony ]"
              className="md:col-start-3"
              style={{ aspectRatio: "1/1", marginTop: "-4px" }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="mt-8"
          >
            <PlaceholderImg
              label="[ 3 białe lezanki — komfortowe miejsce sesji ]"
              style={{ aspectRatio: "21/9", width: "100%" }}
            />
          </motion.div>
        </div>
      </section>
    </main>
  );
}
