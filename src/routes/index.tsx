import type { Variants } from "motion/react";
import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import {
  Phone,
  MapPin,
  MessageCircle,
  Star,
  ArrowUpRight,
  Cake,
  Sparkles,
  Heart,
  Leaf,
  GraduationCap,
  PartyPopper,
  Crown,
  Users,
  Instagram,
  Facebook,
} from "lucide-react";

import heroCake from "@/assets/hero-cake.jpg";
import floatMacaron from "@/assets/float-macaron.png";
import floatDonut from "@/assets/float-donut.png";
import pDream from "@/assets/p-dream.jpg";
import pBento from "@/assets/p-bento.jpg";
import pLotusDonut from "@/assets/p-lotus-donut.jpg";
import pNutellaDonut from "@/assets/p-nutella-donut.jpg";
import pMacarons from "@/assets/p-macarons.jpg";
import pLava from "@/assets/p-lava.jpg";
import pCheesecake from "@/assets/p-cheesecake.jpg";
import pRaffaello from "@/assets/p-raffaello.jpg";
import catBirthday from "@/assets/cat-birthday.jpg";
import catAnniversary from "@/assets/cat-anniversary.jpg";
import catGraduation from "@/assets/cat-graduation.jpg";
import catBride from "@/assets/cat-bride.jpg";
import venue from "@/assets/venue.jpg";
import storefront from "@/assets/storefront.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Blanco Bake Shop — Crafted For Life's Sweetest Moments" },
      {
        name: "description",
        content:
          "Premium cakes, handcrafted desserts and custom celebrations in Wah, Pakistan. Freshly baked daily, complimentary celebration venue.",
      },
      { property: "og:title", content: "Blanco Bake Shop" },
      {
        property: "og:description",
        content: "Luxury bakery in Wah. Custom cakes, signature desserts, free celebration venue.",
      },
    ],
  }),
  component: Index,
});

const reveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-10 bg-gold/60" />
      <span className="eyebrow">{children}</span>
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-5 flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-wide">Blanco</span>
          <span className="eyebrow text-ink-soft">Bake Shop</span>
        </a>
        <nav className="hidden md:flex items-center gap-10 text-sm text-ink-soft">
          <a href="#collection" className="hover:text-ink transition">Collection</a>
          <a href="#experience" className="hover:text-ink transition">Experience</a>
          <a href="#custom" className="hover:text-ink transition">Custom Cakes</a>
          <a href="#venue" className="hover:text-ink transition">Venue</a>
          <a href="#visit" className="hover:text-ink transition">Visit</a>
        </nav>
        <a href="https://wa.me/925140568007" className="btn-luxe hidden md:inline-flex !py-3 !px-5 !text-[0.7rem]">
          Order Now
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-screen overflow-hidden pt-28"
      style={{
        background:
          "radial-gradient(60% 60% at 70% 30%, color-mix(in oklab, var(--mint) 70%, transparent), transparent), linear-gradient(180deg, var(--cream), color-mix(in oklab, var(--mint) 35%, var(--cream)))",
      }}
    >
      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0">
        {[...Array(18)].map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-gold/20"
            style={{
              width: `${4 + (i % 4) * 2}px`,
              height: `${4 + (i % 4) * 2}px`,
              top: `${(i * 37) % 100}%`,
              left: `${(i * 53) % 100}%`,
              animation: `float-soft ${8 + (i % 5)}s ease-in-out ${i * 0.3}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-6 items-center pb-20 lg:pb-32">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          className="lg:col-span-6 relative z-10"
        >
          <motion.div variants={reveal}>
            <SectionLabel>Boutique Bakery · Wah</SectionLabel>
          </motion.div>
          <motion.h1
            variants={reveal}
            className="mt-8 font-display text-[clamp(2.8rem,6.2vw,5.6rem)] leading-[1.02] tracking-tight"
          >
            Crafted For Life's
            <br />
            <span className="italic text-gold">Sweetest</span> Moments
          </motion.h1>
          <motion.p
            variants={reveal}
            className="mt-8 max-w-xl text-lg text-ink-soft leading-relaxed font-light"
          >
            Premium cakes, handcrafted desserts, custom celebrations and
            unforgettable experiences — quietly perfected in Wah.
          </motion.p>

          <motion.div variants={reveal} className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#custom" className="btn-luxe">
              Order Custom Cake <ArrowUpRight className="size-4" />
            </a>
            <a href="#collection" className="btn-ghost">Explore Signature Collection</a>
          </motion.div>

          <motion.div variants={reveal} className="mt-14 flex flex-wrap gap-x-12 gap-y-6 items-center">
            <div>
              <div className="flex items-center gap-1 text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-gold" />
                ))}
              </div>
              <p className="mt-2 text-sm text-ink-soft">
                <span className="text-ink font-medium">214+</span> Customer Reviews
              </p>
            </div>
            <div className="hairline w-px h-10 bg-ink/15" />
            <div className="grid grid-cols-3 gap-8 text-xs uppercase tracking-[0.18em] text-ink-soft">
              <div>Custom<br />Cakes</div>
              <div>Free Celebration<br />Venue</div>
              <div>Freshly Baked<br />Daily</div>
            </div>
          </motion.div>
        </motion.div>

        <div className="lg:col-span-6 relative">
          <motion.div style={{ scale }} className="relative aspect-[4/5] w-full max-w-xl mx-auto">
            <div
              className="absolute -inset-6 rounded-[3rem] blur-3xl opacity-60"
              style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--gold) 25%, transparent), transparent)" }}
            />
            <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] shadow-[var(--shadow-luxe)]">
              <img
                src={heroCake}
                alt="Signature Blanco tiered dream cake with berries and gold leaf"
                className="h-full w-full object-cover"
                width={1280}
                height={1600}
              />
            </div>

            {/* Floating dessert elements */}
            <motion.img
              src={floatMacaron}
              alt=""
              style={{ y: y1 }}
              className="absolute -left-10 top-10 w-28 lg:w-36 drop-shadow-2xl float-a"
              width={144}
              height={144}
            />
            <motion.img
              src={floatDonut}
              alt=""
              style={{ y: y2 }}
              className="absolute -right-8 bottom-16 w-32 lg:w-44 drop-shadow-2xl float-b"
              width={176}
              height={176}
            />
            <motion.img
              src={floatMacaron}
              alt=""
              style={{ y: y2 }}
              className="absolute right-10 -top-6 w-20 opacity-90 float-b"
              width={80}
              height={80}
            />
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs eyebrow text-ink-soft">
        Scroll
      </div>
    </section>
  );
}

const signature = [
  { name: "Dream Cake", desc: "Cloud-soft vanilla layered with vanilla bean cream and gold leaf.", price: "Rs. 4,500", img: pDream },
  { name: "Bento Cake", desc: "A personal indulgence, hand-piped and delivered in a keepsake box.", price: "Rs. 1,200", img: pBento },
  { name: "Lotus Filled Donut", desc: "Brioche pillow filled with warm Lotus Biscoff cream.", price: "Rs. 350", img: pLotusDonut },
  { name: "Nutella Filled Donut", desc: "Glazed brioche with a molten Nutella heart.", price: "Rs. 350", img: pNutellaDonut },
  { name: "Macarons", desc: "Parisian shells in pastel hues, slow-aged for 24 hours.", price: "Rs. 250", img: pMacarons },
  { name: "Molten Lava Cake", desc: "Single-origin chocolate with a flowing dark centre.", price: "Rs. 850", img: pLava },
  { name: "Lotus Cheesecake", desc: "Velvet cream cheese, caramelised biscuit crust.", price: "Rs. 950", img: pCheesecake },
  { name: "Raffaello Cake", desc: "Coconut, almond and white chocolate — feather light.", price: "Rs. 3,800", img: pRaffaello },
];

function Collection() {
  return (
    <section id="collection" className="py-28 lg:py-40 bg-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8 mb-16">
          <div>
            <SectionLabel>Signature Collection</SectionLabel>
            <h2 className="mt-6 font-display text-5xl lg:text-7xl tracking-tight max-w-2xl">
              Our most loved
              <br /> handcrafted <span className="italic text-gold">creations</span>.
            </h2>
          </div>
          <p className="max-w-sm text-ink-soft text-base leading-relaxed">
            A curated edit of the desserts our guests return for — each made by hand, every single morning.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {signature.map((item, i) => (
            <motion.article
              key={item.name}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={reveal}
              transition={{ delay: (i % 4) * 0.08 }}
              className="group relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-3 bottom-3 glass-card rounded-xl p-4 opacity-0 translate-y-3 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  <p className="text-xs eyebrow">From {item.price}</p>
                  <p className="mt-1 text-sm text-ink">{item.desc}</p>
                </div>
              </div>
              <div className="mt-5 flex items-baseline justify-between">
                <h3 className="font-display text-xl">{item.name}</h3>
                <span className="text-xs eyebrow text-ink-soft">{item.price}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

const experience = [
  { icon: Sparkles, title: "Handcrafted Daily", body: "Freshly baked from sunrise with premium ingredients, never a shortcut." },
  { icon: Heart, title: "Custom Celebrations", body: "Cakes designed for birthdays, anniversaries, graduations and the moments between." },
  { icon: PartyPopper, title: "Free Celebration Venue", body: "A beautifully styled space, complimentary, for you and the people you love." },
  { icon: Leaf, title: "Premium Ingredients", body: "Sourced with care. Tasted, tested and chosen for unforgettable flavour." },
];

function Experience() {
  return (
    <section id="experience" className="py-28 lg:py-40 bg-mint/40 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-50"
        style={{ background: "radial-gradient(60% 50% at 20% 20%, color-mix(in oklab, var(--cream) 70%, transparent), transparent)" }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <SectionLabel>The Blanco Experience</SectionLabel>
          <h2 className="mt-6 font-display text-5xl lg:text-7xl tracking-tight">
            Small details.
            <br /> <span className="italic text-gold">Lasting</span> impressions.
          </h2>
        </div>

        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/10 rounded-3xl overflow-hidden border border-ink/10">
          {experience.map((f, i) => (
            <motion.div
              key={f.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={reveal}
              transition={{ delay: i * 0.08 }}
              className="bg-cream p-10 lg:p-12 flex flex-col gap-6 min-h-[320px]"
            >
              <f.icon className="size-7 text-gold" strokeWidth={1.4} />
              <h3 className="font-display text-2xl leading-tight">{f.title}</h3>
              <p className="text-ink-soft leading-relaxed text-sm mt-auto">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const customCats = [
  { name: "Birthday Cakes", img: catBirthday },
  { name: "Anniversary Cakes", img: catAnniversary },
  { name: "Graduation Cakes", img: catGraduation },
  { name: "Bride-To-Be Cakes", img: catBride },
];

function Custom() {
  return (
    <section id="custom" className="py-28 lg:py-40 bg-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-4xl">
          <SectionLabel>Custom Cake Experience</SectionLabel>
          <h2 className="mt-6 font-display text-5xl lg:text-7xl tracking-tight">
            Every celebration deserves
            <br /> something <span className="italic text-gold">extraordinary</span>.
          </h2>
        </div>

        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {customCats.map((c, i) => (
            <motion.a
              href="#visit"
              key={c.name}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={reveal}
              transition={{ delay: i * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl ${
                i % 2 === 0 ? "aspect-[3/4]" : "aspect-[3/4] lg:translate-y-12"
              }`}
            >
              <img
                src={c.img}
                alt={c.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                <p className="eyebrow text-cream/80">Custom</p>
                <h3 className="font-display text-2xl mt-1">{c.name}</h3>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <a href="https://wa.me/925140568007" className="btn-luxe">
            Request Custom Cake Design <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

const venueTypes = [
  { icon: Cake, title: "Birthday Celebrations" },
  { icon: GraduationCap, title: "Graduation Parties" },
  { icon: Heart, title: "Anniversaries" },
  { icon: Crown, title: "Bride-To-Be Events" },
  { icon: Users, title: "Family Gatherings" },
];

function Venue() {
  return (
    <section id="venue" className="py-28 lg:py-40 bg-ink text-cream relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <span className="eyebrow text-gold">Complimentary Venue</span>
          <h2 className="mt-6 font-display text-5xl lg:text-7xl tracking-tight text-cream">
            Celebrate
            <br /> <span className="italic text-gold">with us</span>.
          </h2>
          <p className="mt-8 text-cream/70 leading-relaxed max-w-md text-lg font-light">
            A beautifully styled space, offered complimentary, for life's most meaningful moments — small, intimate and entirely yours.
          </p>

          <ul className="mt-10 space-y-1">
            {venueTypes.map((v) => (
              <li
                key={v.title}
                className="flex items-center justify-between py-4 border-b border-cream/10 group cursor-pointer hover:border-gold/60 transition"
              >
                <div className="flex items-center gap-4">
                  <v.icon className="size-5 text-gold" strokeWidth={1.4} />
                  <span className="font-display text-xl text-cream">{v.title}</span>
                </div>
                <ArrowUpRight className="size-4 text-cream/40 group-hover:text-gold group-hover:rotate-12 transition" />
              </li>
            ))}
          </ul>

          <div className="mt-12">
            <a href="https://wa.me/925140568007" className="btn-luxe !bg-gold !text-ink hover:!bg-cream">
              Reserve Your Celebration <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 relative">
          <div className="relative aspect-[5/6] lg:aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[var(--shadow-luxe)]">
            <img src={venue} alt="Blanco celebration venue interior" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="hidden lg:block absolute -bottom-10 -left-10 glass-card rounded-2xl p-6 max-w-xs">
            <p className="font-display text-3xl text-ink">Free</p>
            <p className="text-sm text-ink-soft mt-2">
              for every Blanco celebration cake ordered with us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const reviews = [
  {
    name: "Ayesha K.",
    role: "Birthday celebration",
    quote:
      "The dream cake was unreal — guests genuinely thought it was flown in from abroad. The team made the entire evening feel special.",
  },
  {
    name: "Hamza R.",
    role: "Anniversary",
    quote:
      "From the first call to the cake reveal, Blanco felt like a luxury brand. The venue space alone is worth visiting.",
  },
  {
    name: "Sara M.",
    role: "Bride-to-be event",
    quote:
      "Easily the most beautifully decorated cake we've ever had in Wah. Every macaron tasted like a tiny gift.",
  },
  {
    name: "Bilal A.",
    role: "Graduation",
    quote:
      "Considered, elegant, and the molten lava cake is dangerous. We'll be back for every milestone.",
  },
];

function Love() {
  return (
    <section className="py-28 lg:py-40 bg-mint/30 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionLabel>Customer Love</SectionLabel>
            <h2 className="mt-6 font-display text-5xl lg:text-7xl tracking-tight max-w-2xl">
              Loved by the <span className="italic text-gold">community</span>.
            </h2>
          </div>
          <div className="flex items-center gap-8">
            <div>
              <div className="flex gap-1 text-gold">
                {[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-gold" />)}
              </div>
              <p className="mt-2 text-sm text-ink-soft"><span className="text-ink font-medium">4.9</span> average rating</p>
            </div>
            <div>
              <p className="font-display text-4xl">214+</p>
              <p className="text-sm text-ink-soft">happy guests</p>
            </div>
          </div>
        </div>
        <div className="mt-16 overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            {[...reviews, ...reviews].map((r, i) => (
              <div key={i} className="glass-card rounded-2xl p-8 min-w-[340px] max-w-[380px]">
                <div className="flex gap-1 text-gold">
                  {[...Array(5)].map((_, j) => <Star key={j} className="size-3.5 fill-gold" />)}
                </div>
                <p className="mt-5 text-ink leading-relaxed font-serif text-xl">"{r.quote}"</p>
                <div className="mt-6 pt-6 border-t border-ink/10">
                  <p className="font-medium text-ink text-sm">{r.name}</p>
                  <p className="text-xs eyebrow text-ink-soft mt-1">{r.role}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const catalog = [
  "Special Cakes", "Cakes", "Donuts", "Macarons",
  "Brownies", "Cupcakes", "Pastries", "Sundaes",
  "Bread & Buns", "Biscuits", "Tea Cakes", "Rusk",
];

function Catalog() {
  return (
    <section className="py-28 lg:py-40 bg-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <SectionLabel>The Full Collection</SectionLabel>
          <h2 className="mt-6 font-display text-5xl lg:text-7xl tracking-tight">
            A boutique <span className="italic text-gold">catalogue</span>
            <br /> of everyday luxuries.
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-ink/10 rounded-3xl overflow-hidden border border-ink/10">
          {catalog.map((c, i) => (
            <motion.a
              href="#visit"
              key={c}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.05, duration: 0.6 }}
              className="bg-cream group p-8 lg:p-10 flex flex-col justify-between min-h-[180px] hover:bg-mint/40 transition-colors duration-500"
            >
              <span className="eyebrow text-ink-soft">0{(i % 9) + 1}</span>
              <div className="mt-auto flex items-end justify-between">
                <h3 className="font-display text-2xl lg:text-3xl leading-tight">{c}</h3>
                <ArrowUpRight className="size-5 text-ink-soft group-hover:text-gold group-hover:rotate-12 transition" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="py-28 lg:py-40 bg-mint/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as const }}
          className="relative"
        >
          <div className="overflow-hidden rounded-[2rem] shadow-[var(--shadow-luxe)] aspect-[4/3]">
            <img src={storefront} alt="Blanco Bake Shop storefront in Wah" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-6 glass-card rounded-2xl px-6 py-4 hidden sm:block">
            <p className="eyebrow">Open Daily</p>
            <p className="font-display text-2xl mt-1">Wah, Pakistan</p>
          </div>
        </motion.div>

        <div>
          <SectionLabel>Visit Blanco</SectionLabel>
          <h2 className="mt-6 font-display text-5xl lg:text-6xl tracking-tight">
            Visit our <span className="italic text-gold">bakery</span>.
          </h2>
          <p className="mt-6 text-ink-soft text-lg leading-relaxed max-w-md font-light">
            Step into the boutique. Take your time. Every dessert in front of you was made this morning.
          </p>

          <dl className="mt-12 space-y-6">
            <div className="flex gap-5">
              <MapPin className="size-5 text-gold mt-1" strokeWidth={1.4} />
              <div>
                <dt className="eyebrow text-ink-soft">Address</dt>
                <dd className="mt-1 font-display text-xl">QPMJ+X8V, Wah</dd>
              </div>
            </div>
            <div className="flex gap-5">
              <Phone className="size-5 text-gold mt-1" strokeWidth={1.4} />
              <div>
                <dt className="eyebrow text-ink-soft">Phone</dt>
                <dd className="mt-1 font-display text-xl">(051) 4568007</dd>
              </div>
            </div>
            <div className="flex gap-5">
              <Sparkles className="size-5 text-gold mt-1" strokeWidth={1.4} />
              <div>
                <dt className="eyebrow text-ink-soft">Hours</dt>
                <dd className="mt-1 font-display text-xl">Open Daily</dd>
              </div>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="https://maps.google.com/?q=QPMJ%2BX8V+Wah"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              Get Directions
            </a>
            <a href="tel:+925140568007" className="btn-ghost">Call Now</a>
            <a href="https://wa.me/925140568007" className="btn-luxe">
              <MessageCircle className="size-4" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="py-28 lg:py-44 bg-cream relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-60 pointer-events-none"
        style={{ background: "radial-gradient(50% 60% at 50% 50%, color-mix(in oklab, var(--mint) 70%, transparent), transparent)" }}
      />
      <div className="relative mx-auto max-w-5xl px-6 lg:px-10 text-center">
        <SectionLabel>
          <span className="inline-flex justify-center w-full">Let's Create Together</span>
        </SectionLabel>
        <h2 className="mt-8 font-display text-5xl lg:text-8xl tracking-tight leading-[1.02]">
          Let's create something
          <br /> <span className="italic text-gold">sweet</span> together.
        </h2>
        <p className="mt-8 text-ink-soft text-lg max-w-xl mx-auto font-light leading-relaxed">
          From custom cakes to unforgettable celebrations, we're here to make every moment special.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a href="https://wa.me/925140568007" className="btn-luxe">Order Now</a>
          <a href="#venue" className="btn-ghost">Book Celebration</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-cream/70 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <p className="font-display text-3xl text-cream">Blanco</p>
            <p className="eyebrow text-cream/50 mt-2">Bake Shop · Wah</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed">
              A boutique bakery for the moments worth remembering. Handcrafted, daily, with care.
            </p>
          </div>
          <div>
            <p className="eyebrow text-cream/50">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href="#collection" className="hover:text-gold transition">Signature Collection</a></li>
              <li><a href="#custom" className="hover:text-gold transition">Custom Cakes</a></li>
              <li><a href="#venue" className="hover:text-gold transition">Celebration Venue</a></li>
              <li><a href="#visit" className="hover:text-gold transition">Visit Us</a></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-cream/50">Contact</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>QPMJ+X8V, Wah</li>
              <li>(051) 4568007</li>
              <li>Open Daily</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a href="#" aria-label="Instagram" className="size-10 rounded-full border border-cream/15 grid place-items-center hover:bg-gold hover:text-ink hover:border-gold transition">
                <Instagram className="size-4" />
              </a>
              <a href="#" aria-label="Facebook" className="size-10 rounded-full border border-cream/15 grid place-items-center hover:bg-gold hover:text-ink hover:border-gold transition">
                <Facebook className="size-4" />
              </a>
              <a href="https://wa.me/925140568007" aria-label="WhatsApp" className="size-10 rounded-full border border-cream/15 grid place-items-center hover:bg-gold hover:text-ink hover:border-gold transition">
                <MessageCircle className="size-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-wrap items-center justify-between gap-4 text-xs text-cream/40">
          <p>© {new Date().getFullYear()} Blanco Bake Shop. Crafted with care in Wah.</p>
          <p className="eyebrow">Premium · Handcrafted · Daily</p>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <Nav />
      <Hero />
      <Collection />
      <Experience />
      <Custom />
      <Venue />
      <Love />
      <Catalog />
      <Visit />
      <FinalCta />
      <Footer />
    </main>
  );
}
