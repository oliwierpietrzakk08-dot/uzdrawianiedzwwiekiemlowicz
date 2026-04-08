"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Menu, X, ShieldCheck, Heart, MapPin, Music, Users, Sparkles, Phone, Mail, Clock } from "lucide-react";

const navLinks = [
  { label: "O mnie", href: "#o-mnie" },
  { label: "Usługi", href: "#usługi" },
  { label: "Sprzęt", href: "#sprzet" },
  { label: "Kontakt", href: "#kontakt" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 50));
    return unsub;
  }, [scrollY]);

  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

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
        {/* Logo */}
        {/* TODO: zastąp tekst przez <Image src="/logo.png" alt="Sounds Krystyna Perkowska" /> gdy logo będzie dostępne */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="text-[22px] font-bold tracking-wide transition-colors duration-300"
          style={{
            fontFamily: "var(--font-cormorant)",
            color: scrolled ? "var(--text-dark)" : "white",
          }}
        >
          Krystyna Perkowska
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleSmoothScroll(e, link.href)}
              className="text-[15px] transition-colors duration-200 hover:opacity-70"
              style={{
                fontFamily: "var(--font-dm-sans)",
                color: scrolled ? "var(--brown-main)" : "rgba(255,255,255,0.9)",
              }}
            >
              {link.label}
            </a>
          ))}

          {/* CTA */}
          <a
            href="https://booksy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-full text-[15px] font-medium transition-colors duration-300"
            style={{
              fontFamily: "var(--font-dm-sans)",
              backgroundColor: "var(--brown-main)",
              color: "var(--warm-white)",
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

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 transition-colors duration-300"
          style={{ color: scrolled ? "var(--text-dark)" : "white" }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Otwórz menu"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: mobileOpen ? "320px" : "0px",
          backgroundColor: "rgba(250,248,244,0.98)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="flex flex-col px-6 pb-6 pt-2 gap-5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleSmoothScroll(e, link.href)}
              className="text-[17px] transition-opacity hover:opacity-70"
              style={{
                fontFamily: "var(--font-dm-sans)",
                color: "var(--brown-main)",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://booksy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start px-5 py-2 rounded-full text-[15px] font-medium"
            style={{
              fontFamily: "var(--font-dm-sans)",
              backgroundColor: "var(--brown-main)",
              color: "var(--warm-white)",
            }}
          >
            Zarezerwuj
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background placeholder */}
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

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-[800px] mx-auto">
        {/* H1 */}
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

        {/* Subtitle */}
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

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          {/* Primary */}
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

          {/* Secondary */}
          <a
            href="#o-mnie"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#o-mnie")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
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

/* ─────────────────────────────────────────────────────
   O MNIE
───────────────────────────────────────────────────── */
function SectionOMnie() {
  const highlights = [
    { Icon: ShieldCheck, text: "Certyfikowana terapeutka sound healingu" },
    { Icon: Heart, text: "Indywidualne podejście — małe grupy i sesje 1:1" },
    { Icon: MapPin, text: "Łowicz, ul. Kozia — zapraszam do gabinetu" },
  ];

  return (
    <section
      id="o-mnie"
      className="py-24"
      style={{ backgroundColor: "var(--cream)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Lewa: placeholder zdjęcia */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="rounded-2xl flex items-center justify-center"
          style={{
            aspectRatio: "3/4",
            backgroundColor: "rgba(196,154,114,0.2)",
            fontFamily: "var(--font-dm-sans)",
            color: "var(--brown-light)",
            fontSize: "14px",
            letterSpacing: "0.08em",
          }}
        >
          [ zdjęcie Krystyny ]
        </motion.div>

        {/* Prawa: tekst */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
        >
          <h2
            className="font-bold leading-tight"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(36px, 4vw, 48px)",
              color: "var(--text-dark)",
            }}
          >
            Cześć, jestem Krystyna
          </h2>

          <p
            className="mt-6 font-light leading-relaxed"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "18px",
              color: "rgba(44,31,20,0.8)",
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
                    color: "rgba(44,31,20,0.7)",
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
  );
}

/* ─────────────────────────────────────────────────────
   USŁUGI
───────────────────────────────────────────────────── */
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

function SectionUslugi() {
  return (
    <section
      id="usługi"
      className="py-24"
      style={{ backgroundColor: "var(--warm-white)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <h2
            className="font-bold"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(36px, 4vw, 48px)",
              color: "var(--text-dark)",
            }}
          >
            Co oferuję
          </h2>
          <p
            className="mt-3"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "18px",
              color: "rgba(44,31,20,0.5)",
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
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              style={{
                backgroundColor: "white",
                border: "1px solid rgba(196,154,114,0.30)",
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
                  color: "rgba(44,31,20,0.72)",
                }}
              >
                {desc}
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span
                  className="px-3 py-1 rounded-full"
                  style={{
                    fontFamily: "var(--font-dm-sans)",
                    fontSize: "13px",
                    backgroundColor: "var(--cream)",
                    color: "var(--brown-main)",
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
  );
}

/* ─────────────────────────────────────────────────────
   SPRZĘT
───────────────────────────────────────────────────── */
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
        backgroundColor: "rgba(196,154,114,0.15)",
        fontFamily: "var(--font-dm-sans)",
        color: "var(--brown-light)",
        fontSize: "13px",
        letterSpacing: "0.08em",
        ...style,
      }}
    >
      {label}
    </div>
  );
}

function SectionSprzet() {
  return (
    <section
      id="sprzet"
      className="py-24"
      style={{ backgroundColor: "var(--cream)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2
            className="font-bold"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(36px, 4vw, 48px)",
              color: "var(--text-dark)",
            }}
          >
            Instrumenty, którymi pracuję
          </h2>
          <p
            className="mt-3"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "18px",
              color: "rgba(44,31,20,0.5)",
            }}
          >
            Starannie dobrane narzędzia do każdej sesji
          </p>
        </motion.div>

        {/* Asymetryczny grid desktop (grid-cols-3), mobile linear */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {/* Left big — spans 2 cols on desktop */}
          <PlaceholderImg
            label="[ misy tybetańskie ]"
            className="md:col-span-2"
            style={{ aspectRatio: "16/9" }}
          />
          {/* Right top */}
          <PlaceholderImg
            label="[ gong ]"
            style={{ aspectRatio: "1/1" }}
          />
          {/* Right bottom — on desktop place in col 3, row 2 */}
          <PlaceholderImg
            label="[ dzwony ]"
            className="md:col-start-3"
            style={{ aspectRatio: "1/1", marginTop: "-4px" }}
          />
        </motion.div>

        {/* Lezanki — full width */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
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
  );
}

/* ─────────────────────────────────────────────────────
   OPINIE
───────────────────────────────────────────────────── */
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
                border: "1px solid rgba(196,154,114,0.25)",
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
                  color: "rgba(44,31,20,0.75)",
                }}
              >
                &ldquo;{quote}&rdquo;
              </p>
              <p
                className="mt-6 font-medium"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "14px",
                  color: "rgba(44,31,20,0.40)",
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

/* ─────────────────────────────────────────────────────
   CTA BANNER
───────────────────────────────────────────────────── */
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

/* ─────────────────────────────────────────────────────
   KONTAKT
───────────────────────────────────────────────────── */
function SectionKontakt() {
  const contactItems = [
    { Icon: MapPin, text: "ul. Kozia, Łowicz" },
    { Icon: Phone, text: "797 124 446" },
    { Icon: Mail, text: "[email — do uzupełnienia]" },
    { Icon: Clock, text: "Sesje: pon–sob, godz. do ustalenia" },
  ];

  return (
    <section
      id="kontakt"
      className="py-24"
      style={{ backgroundColor: "var(--cream)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-bold"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(36px, 4vw, 48px)",
            color: "var(--text-dark)",
          }}
        >
          Znajdź mnie w Łowiczu
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 items-start">
          {/* Lewa — dane kontaktowe */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
                      color: "rgba(44,31,20,0.80)",
                    }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>

            <div
              className="mt-8"
              style={{ borderTop: "1px solid rgba(196,154,114,0.30)" }}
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

          {/* Prawa — mapa placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
  );
}

/* ─────────────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer
      className="py-8"
      style={{ backgroundColor: "var(--text-dark)" }}
    >
      <div
        className="max-w-7xl mx-auto px-6 md:px-10 flex flex-wrap justify-between items-center gap-4"
      >
        <p
          style={{
            fontFamily: "var(--font-dm-sans)",
            fontSize: "14px",
            color: "rgba(255,255,255,0.60)",
          }}
        >
          © 2025 Krystyna Perkowska · Sound Healing · Łowicz
        </p>

        <div className="flex gap-6">
          <a
            href="#"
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
          </a>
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

/* ─────────────────────────────────────────────────────
   PAGE
───────────────────────────────────────────────────── */
export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <SectionOMnie />
      <SectionUslugi />
      <SectionSprzet />
      <SectionOpinie />
      <CtaBanner />
      <SectionKontakt />
      <Footer />
    </main>
  );
}
