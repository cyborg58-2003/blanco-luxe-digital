import type { Variants } from "motion/react";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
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
  Menu,
} from "lucide-react";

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

// Shared section components, used across all routes.

const reveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } },
};

function WhatsAppIcon({ className = "size-4 fill-[#25D366]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} stroke="currentColor" strokeWidth="0" aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.66.986 3.298 1.488 5.417 1.489 5.426.002 9.843-4.415 9.847-9.847.002-2.63-1.023-5.101-2.885-6.964C17.16 1.97 14.685.947 12.05.947c-5.432 0-9.85 4.417-9.855 9.848-.001 2.025.524 3.7 1.543 5.378l-1.01 3.689 3.929-.982zM17.13 14.28c-.282-.14-1.67-.82-1.928-.915-.258-.095-.447-.14-.636.14-.188.28-.73.915-.893 1.104-.164.19-.327.21-.61.07-.282-.14-1.194-.44-2.274-1.402-.84-.75-1.407-1.675-1.572-1.954-.163-.28-.018-.431.122-.571.127-.127.282-.33.424-.495.142-.165.19-.28.283-.466.094-.188.047-.353-.024-.494-.071-.14-.635-1.53-.87-2.096-.23-.556-.462-.481-.636-.49-.164-.008-.353-.01-.542-.01-.189 0-.497.07-.757.353-.26.28-.992.97-.992 2.37 0 1.4 1.017 2.75 1.158 2.94.14.19 2.002 3.058 4.848 4.285.677.29 1.206.463 1.618.594.68.216 1.3.185 1.79.112.546-.08 1.67-.68 1.905-1.34.235-.66.235-1.22.165-1.34-.07-.12-.258-.21-.54-.35z" />
    </svg>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-10 bg-gold/60" />
      <span className="eyebrow">{children}</span>
    </div>
  );
}

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/collection", label: "Our Collection" },
  { to: "/custom-cakes", label: "Custom Cakes" },
  { to: "/venue", label: "Celebrations" },
  { to: "/about", label: "Our Story" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 w-full" style={{ height: 72 }}>
      <div className="h-full bg-white border-b border-black/[0.07] lg:bg-cream/40 lg:backdrop-blur-md lg:border-ink/5">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-center leading-none text-center select-none">
            <span className="font-display text-xl lg:text-2xl tracking-wider text-ink font-semibold">BLANCO</span>
            <span className="text-[0.5rem] tracking-[0.25em] text-gold uppercase mt-0.5 font-medium">Bake Shop</span>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm text-ink-soft">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                className="relative py-2 hover:text-ink transition flex flex-col items-center"
              >
                {({ isActive }) => (
                  <>
                    <span className={isActive ? "text-ink font-semibold" : "text-ink-soft hover:text-ink"}>
                      {l.label}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavUnderline"
                        className="absolute bottom-0 h-[2px] w-5 bg-[#2E4A3F] rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </Link>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2 lg:gap-3">
            <a
              href="https://wa.me/925140568007"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white border border-black/[0.08] shadow-sm font-medium text-ink hover:bg-ink hover:text-white transition duration-300"
            >
              <WhatsAppIcon className="size-4 fill-[#25D366] flex-none" />
              <span className="hidden sm:inline text-[0.72rem] font-medium tracking-wide">Order on WhatsApp</span>
              <span className="sm:hidden text-xs font-medium">Order</span>
            </a>
            <button className="size-9 lg:size-10 rounded-full bg-[#E6F4EA] flex items-center justify-center text-[#2E4A3F] hover:bg-[#2E4A3F] hover:text-white transition duration-300">
              <Menu className="size-4 lg:size-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

function LeafOverlay({
  className,
  rotate = 0,
  size = 120,
  opacity = 0.15,
  blur = 2,
}: {
  className?: string;
  rotate?: number;
  size?: number;
  opacity?: number;
  blur?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity, scale: 1 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className={`pointer-events-none absolute z-10 ${className}`}
      style={{
        width: size,
        height: size,
        transform: `rotate(${rotate}deg)`,
        filter: blur ? `blur(${blur}px)` : undefined,
      }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="w-full h-full text-emerald-800/15 fill-emerald-800/5"
      >
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8A7 7 0 0 1 11 20Z" />
        <path d="M9 22c0-3 2-5 2-7" />
      </svg>
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  const customerAvatars = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&fit=crop&q=80",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&fit=crop&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&fit=crop&q=80",
  ];

  const featureCards = [
    { icon: Cake, label: "Custom Cakes", desc: "Made just for you" },
    { icon: PartyPopper, label: "Free Venue", desc: "For your celebrations" },
    { icon: Leaf, label: "Fresh Ingredients", desc: "Always premium" },
    { icon: Heart, label: "Made With Love", desc: "In every creation" },
  ];

  const carouselItems = [
    { name: "Dream Cake", img: pDream },
    { name: "Bento Cake", img: pBento },
    { name: "Lotus Donut", img: pLotusDonut },
    { name: "Macarons", img: pMacarons },
    { name: "Lava Cake", img: pLava },
    { name: "Lotus Cheesecake", img: pCheesecake },
  ];

  const TrustRow = ({ light = false }: { light?: boolean }) => (
    <div className="flex items-center gap-3 flex-wrap">
      <div className="flex -space-x-2">
        {customerAvatars.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            className={`size-7 rounded-full border-2 object-cover shadow-sm ${light ? "border-white" : "border-cream"}`}
          />
        ))}
      </div>
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <span className="text-xs text-ink-soft font-medium tracking-wide">214+ Happy Customers</span>
    </div>
  );

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(50% 50% at 30% 30%, color-mix(in oklab, var(--mint) 25%, transparent), transparent), linear-gradient(180deg, var(--cream), color-mix(in oklab, var(--mint) 15%, var(--cream)))",
      }}
    >
      {/* =====================
          MOBILE LAYOUT (< 768px)
          ===================== */}
      <div className="md:hidden pt-[72px]">
        <LeafOverlay className="right-0 top-16" rotate={-30} size={100} opacity={0.1} blur={1} />
        <LeafOverlay className="left-[-15px] top-28" rotate={60} size={80} opacity={0.08} blur={1} />

        {/* Text block */}
        <div className="px-5 pt-8 pb-5">
          <h1 className="font-display text-[2.75rem] leading-[1.07] tracking-tight text-ink">
            <span className="font-serif italic font-normal text-ink/75 block mb-1">Crafted for</span>
            <span className="text-[#4A6E56] font-serif font-light block">Life's Sweetest</span>
            <span className="text-[#4A6E56] font-serif font-light block">Moments</span>
          </h1>
          <p className="mt-4 text-[0.95rem] text-ink-soft max-w-[300px] font-light leading-[1.7]">
            Premium cakes, handcrafted desserts and unforgettable celebrations in Wah.
          </p>
          {/* Full-width stacked CTA buttons */}
          <div className="mt-6 flex flex-col gap-3">
            <a
              href="https://wa.me/925140568007"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2.5 px-5 py-4 rounded-[14px] bg-[#2E4A3F] text-cream hover:bg-[#3d6053] transition duration-300 font-medium text-sm shadow-sm group"
            >
              <span>Order Custom Cake</span>
              <WhatsAppIcon className="size-4 fill-cream group-hover:scale-110 transition-transform" />
            </a>
            <Link
              to="/collection"
              className="w-full flex items-center justify-center gap-2.5 px-5 py-4 rounded-[14px] border border-black/[0.12] bg-white hover:bg-ink hover:text-white transition duration-300 text-sm text-ink font-medium shadow-sm"
            >
              <span>Explore Collection</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>

        {/* Hero image — full-width, 4:3, 24px radius */}
        <div className="px-5 pb-5">
          <div className="aspect-[4/3] rounded-[24px] overflow-hidden shadow-[0_8px_48px_-12px_rgba(0,0,0,0.2)]">
            <img
              src={storefront}
              alt="Blanco Boutique Storefront"
              className="h-full w-full object-cover object-[center_top]"
            />
          </div>
        </div>

        {/* Trust indicators */}
        <div className="px-5 pb-5">
          <TrustRow light />
        </div>

        {/* Feature highlight cards — horizontal scroll */}
        <div className="overflow-x-auto scroll-hide pb-8" style={{ scrollSnapType: "x mandatory" }}>
          <div className="flex gap-3 px-5 w-max">
            {featureCards.map((f, i) => (
              <div
                key={i}
                className="w-[150px] flex-none bg-white rounded-[18px] border border-black/[0.07] p-4 shadow-sm"
                style={{ scrollSnapAlign: "start" }}
              >
                <div className="size-9 rounded-xl bg-[#F0F5F1] flex items-center justify-center mb-3">
                  <f.icon className="size-4 text-[#4A6E56]" strokeWidth={1.5} />
                </div>
                <p className="text-[0.82rem] font-semibold text-ink leading-tight">{f.label}</p>
                <p className="mt-1 text-[0.69rem] text-ink-soft leading-snug">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* =====================
          TABLET LAYOUT (768px–1023px)
          ===================== */}
      <div className="hidden md:block lg:hidden pt-[72px]">
        <LeafOverlay className="left-4 top-20" rotate={35} size={120} opacity={0.1} blur={1} />
        <LeafOverlay className="right-6 top-16" rotate={-40} size={150} opacity={0.12} blur={2} />

        <div className="px-8 pt-10 pb-10">
          <div className="grid grid-cols-2 gap-10 items-start">
            {/* Left: text */}
            <div>
              <h1 className="font-display text-[3rem] leading-[1.08] tracking-tight text-ink">
                <span className="font-serif italic font-normal text-ink/75 block mb-1">Crafted for</span>
                <span className="text-[#4A6E56] font-serif font-light block">Life's Sweetest</span>
                <span className="text-[#4A6E56] font-serif font-light block">Moments</span>
              </h1>
              <p className="mt-5 text-base text-ink-soft max-w-sm font-light leading-relaxed">
                Premium cakes, handcrafted desserts and unforgettable celebrations in Wah.
              </p>
              <div className="mt-7 flex flex-col gap-3 max-w-[280px]">
                <a
                  href="https://wa.me/925140568007"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-[12px] bg-[#2E4A3F] text-cream hover:bg-[#3d6053] transition duration-300 font-medium text-sm shadow-sm group"
                >
                  <span>Order Custom Cake</span>
                  <WhatsAppIcon className="size-4 fill-cream group-hover:scale-110 transition-transform" />
                </a>
                <Link
                  to="/collection"
                  className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-[12px] border border-black/[0.12] bg-white hover:bg-ink hover:text-white transition duration-300 text-sm text-ink font-medium shadow-sm"
                >
                  <span>Explore Collection</span>
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
              <div className="mt-7">
                <TrustRow light />
              </div>
            </div>

            {/* Right: storefront image */}
            <div className="aspect-[3/4] rounded-[28px] overflow-hidden shadow-[0_16px_60px_-20px_rgba(0,0,0,0.2)]">
              <img
                src={storefront}
                alt="Blanco Boutique Storefront"
                className="h-full w-full object-cover object-[center_top]"
              />
            </div>
          </div>

          {/* Feature cards — 2×2 grid on tablet */}
          <div className="mt-8 grid grid-cols-2 gap-3">
            {featureCards.map((f, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-black/[0.07] p-5 shadow-sm flex gap-4 items-start"
              >
                <div className="size-9 flex-none rounded-xl bg-[#F0F5F1] flex items-center justify-center">
                  <f.icon className="size-[18px] text-[#4A6E56]" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{f.label}</p>
                  <p className="mt-0.5 text-xs text-ink-soft leading-snug">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* =====================
          DESKTOP LAYOUT (1024px+)
          ===================== */}
      <div className="hidden lg:flex flex-col min-h-[680px] lg:h-screen justify-between relative bg-cream overflow-hidden">
        {/* Floating leaves */}
        <LeafOverlay className="left-4 top-16" rotate={35} size={150} opacity={0.12} blur={1} />
        <LeafOverlay className="right-10 top-12" rotate={-45} size={180} opacity={0.15} blur={2} />
        <LeafOverlay className="left-8 bottom-32" rotate={105} size={130} opacity={0.12} blur={1} />
        <LeafOverlay className="left-[45%] top-[30%]" rotate={15} size={70} opacity={0.08} blur={0.5} />

        {/* Main content */}
        <div className="relative mx-auto max-w-7xl px-10 w-full z-10 flex-grow flex items-center pt-20 pb-28">
          <div className="grid grid-cols-12 gap-4 items-center w-full">
            <div className="col-span-5 relative z-10 flex flex-col pt-4">
              {/* Elegant Gold Leaf branch icon at top */}
              <div className="text-[#C49A57] mb-2 flex items-center justify-start">
                <svg className="w-10 h-7" viewBox="0 0 48 32" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 28c12-3 20-5 28-12s10-10 12-12" strokeLinecap="round" />
                  <path d="M14 22c-3-3-4-8 0-10 2 2 3 6 0 10z" fill="currentColor" fillOpacity="0.15" />
                  <path d="M24 16c-3-3-4-8 0-10 2 2 3 6 0 10z" fill="currentColor" fillOpacity="0.15" />
                  <path d="M34 11c-2-2-3-7 0-9 2 2 2 5 0 9z" fill="currentColor" fillOpacity="0.15" />
                  <path d="M18 25c3-2 7-1 8 2-1 3-5 3-8-2z" fill="currentColor" fillOpacity="0.15" />
                  <path d="M28 19c3-2 7-1 8 2-1 3-5 3-8-2z" fill="currentColor" fillOpacity="0.15" />
                </svg>
              </div>

              <h1 className="font-display text-[3.2rem] xl:text-[3.6rem] leading-[1.08] tracking-tight text-ink">
                <span className="font-serif italic font-normal text-ink/75 block mb-0.5">Crafted for</span>
                <span className="text-[#2E4A3F] font-serif font-light block">Life's Sweetest</span>
                <span className="text-[#2E4A3F] font-serif font-light block">Moments</span>
              </h1>

              {/* Gold divider line and dot */}
              <div className="flex items-center gap-2 mt-2 mb-3">
                <div className="w-20 h-[1.5px] bg-[#C49A57]" />
                <div className="size-2 rounded-full bg-[#C49A57]" />
              </div>

              <p className="mt-1 text-base xl:text-lg text-ink-soft max-w-md font-light leading-relaxed">
                Premium cakes, handcrafted desserts and unforgettable celebrations in Wah.
              </p>
              
              <div className="mt-5 flex items-center gap-4">
                <a
                  href="https://wa.me/925140568007"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2E4A3F] text-cream hover:bg-[#C9A96E] transition duration-300 font-medium text-sm shadow-sm group"
                >
                  <WhatsAppIcon className="size-4 fill-cream group-hover:scale-110 transition-transform" />
                  <span>Order Custom Cake</span>
                </a>
                <Link
                  to="/collection"
                  className="flex items-center gap-2 px-6 py-3.5 rounded-full border border-ink/15 bg-white hover:bg-ink hover:text-white transition duration-300 text-sm text-ink font-medium shadow-sm group"
                >
                  <span>Explore Collection</span>
                  <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
              <div className="mt-5">
                <TrustRow />
              </div>
            </div>
            <div className="col-span-7 h-auto" />
          </div>
        </div>

        {/* Absolute storefront image — right side */}
        <div className="absolute top-[72px] bottom-0 right-0 w-[58%] z-0 overflow-hidden rounded-bl-[56px] shadow-sm">
          <div className="relative h-full w-full">
            <img
              src={storefront}
              alt="Blanco Boutique Storefront"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-cream via-cream/80 to-transparent z-10" />
          </div>
        </div>

        {/* Bottom Bar: Features on Left, Carousel on Right */}
        <div className="absolute bottom-4 left-10 right-10 z-20 flex items-center justify-between gap-6 max-w-7xl mx-auto w-[calc(100%-80px)]">
          {/* Features on the left */}
          <div className="flex items-center gap-6 bg-transparent py-2">
            {featureCards.map((f, i) => (
              <div key={i} className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-white border border-ink/5 flex items-center justify-center shadow-sm">
                    <f.icon className="size-5 text-[#4A6E56]" strokeWidth={1.5} />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold text-ink leading-tight">{f.label}</span>
                    <span className="text-[10px] text-ink-soft font-light mt-0.5">{f.desc.replace(/\.$/, "")}</span>
                  </div>
                </div>
                {i < featureCards.length - 1 && (
                  <div className="h-8 w-px bg-black/10" />
                )}
              </div>
            ))}
          </div>

          {/* Carousel on the right */}
          <div className="flex items-center gap-3 bg-white p-4 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.08)] rounded-[36px] border border-ink/5">
            {/* Left navigation arrow */}
            <button className="size-8 rounded-full bg-black/[0.03] hover:bg-black/[0.08] flex items-center justify-center text-ink-soft transition duration-300">
              <span className="text-sm font-medium">&larr;</span>
            </button>

            {/* Carousel items */}
            <div className="flex items-center gap-6 px-2">
              {carouselItems.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center group cursor-pointer transition duration-300">
                  <div className="size-14 rounded-full overflow-hidden border border-ink/5 shadow-sm group-hover:scale-105 transition-transform duration-300">
                    <img src={item.img} alt={item.name} className="size-full object-cover" />
                  </div>
                  <span className="text-[10px] font-bold text-ink-soft mt-2 group-hover:text-ink transition-colors duration-300">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Right navigation arrow */}
            <button className="size-8 rounded-full bg-[#C9A96E]/10 hover:bg-[#C9A96E]/20 flex items-center justify-center text-[#C9A96E] transition duration-300">
              <span className="text-sm font-bold">&rarr;</span>
            </button>
          </div>
        </div>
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

export function Collection() {
  return (
    <section id="collection" className="py-16 md:py-24 lg:py-40 bg-cream overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="px-5 md:px-8 lg:px-10 flex items-end justify-between gap-6 mb-8 lg:mb-16">
          <div>
            <SectionLabel>Signature Collection</SectionLabel>
            <h2 className="mt-4 lg:mt-6 font-display text-3xl md:text-4xl lg:text-7xl tracking-tight max-w-2xl">
              Our most loved
              <br /> handcrafted <span className="italic text-gold">creations</span>.
            </h2>
          </div>
          <Link
            to="/collection"
            className="hidden lg:flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink transition whitespace-nowrap"
          >
            View All <ArrowUpRight className="size-4" />
          </Link>
        </div>

        {/* Mobile / Tablet — horizontal scroll */}
        <div className="lg:hidden">
          <div className="overflow-x-auto scroll-hide pb-2" style={{ scrollSnapType: "x mandatory" }}>
            <div className="flex gap-4 pl-5 md:pl-8 pr-5 md:pr-8 w-max">
              {signature.map((item) => (
                <div
                  key={item.name}
                  className="flex-none w-[180px] md:w-[220px] cursor-pointer group"
                  style={{ scrollSnapAlign: "start" }}
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-muted">
                    <img
                      src={item.img}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 px-0.5">
                    <h3 className="font-display text-[0.95rem] leading-tight">{item.name}</h3>
                    <span className="text-[0.67rem] eyebrow text-ink-soft mt-0.5 block">From {item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="px-5 md:px-8 mt-6">
            <Link
              to="/collection"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink border border-black/10 rounded-full px-5 py-2.5 bg-white hover:bg-ink hover:text-white transition duration-300"
            >
              View All <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>

        {/* Desktop — 4-column grid */}
        <div className="hidden lg:block px-10">
          <div className="grid grid-cols-4 gap-8">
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

export function Experience() {
  return (
    <section id="experience" className="py-16 md:py-28 lg:py-40 bg-mint/40 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{ background: "radial-gradient(60% 50% at 20% 20%, color-mix(in oklab, var(--cream) 70%, transparent), transparent)" }}
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="max-w-3xl">
          <SectionLabel>The Blanco Experience</SectionLabel>
          <h2 className="mt-4 lg:mt-6 font-display text-3xl md:text-4xl lg:text-7xl tracking-tight">
            Small details.
            <br /> <span className="italic text-gold">Lasting</span> impressions.
          </h2>
        </div>

        <div className="mt-10 lg:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/10 rounded-2xl lg:rounded-3xl overflow-hidden border border-ink/10">
          {experience.map((f, i) => (
            <motion.div
              key={f.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={reveal}
              transition={{ delay: i * 0.08 }}
              className="bg-cream p-8 lg:p-12 flex flex-col gap-4 lg:gap-6 min-h-[200px] lg:min-h-[320px]"
            >
              <f.icon className="size-6 lg:size-7 text-gold" strokeWidth={1.4} />
              <h3 className="font-display text-xl lg:text-2xl leading-tight">{f.title}</h3>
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

export function Custom() {
  return (
    <section id="custom" className="py-16 md:py-28 lg:py-40 bg-cream">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="max-w-4xl">
          <SectionLabel>Custom Cake Experience</SectionLabel>
          <h2 className="mt-4 lg:mt-6 font-display text-3xl md:text-4xl lg:text-7xl tracking-tight">
            Every celebration deserves
            <br /> something <span className="italic text-gold">extraordinary</span>.
          </h2>
        </div>

        <div className="mt-10 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
          {customCats.map((c, i) => (
            <motion.a
              href="/visit"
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
              <div className="absolute inset-x-0 bottom-0 p-4 lg:p-6 text-cream">
                <p className="eyebrow text-cream/80">Custom</p>
                <h3 className="font-display text-base lg:text-2xl mt-1">{c.name}</h3>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 lg:mt-20 flex justify-center">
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

export function Venue() {
  return (
    <section id="venue" className="py-16 md:py-28 lg:py-40 bg-ink text-cream relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5">
          <span className="eyebrow text-gold">Complimentary Venue</span>
          <h2 className="mt-4 lg:mt-6 font-display text-4xl md:text-5xl lg:text-7xl tracking-tight text-cream">
            Celebrate
            <br /> <span className="italic text-gold">with us</span>.
          </h2>
          <p className="mt-6 lg:mt-8 text-cream/70 leading-relaxed max-w-md text-base lg:text-lg font-light">
            A beautifully styled space, offered complimentary, for life's most meaningful moments — small, intimate and entirely yours.
          </p>

          <ul className="mt-8 lg:mt-10 space-y-1">
            {venueTypes.map((v) => (
              <li
                key={v.title}
                className="flex items-center justify-between py-4 border-b border-cream/10 group cursor-pointer hover:border-gold/60 transition"
              >
                <div className="flex items-center gap-4">
                  <v.icon className="size-5 text-gold" strokeWidth={1.4} />
                  <span className="font-display text-lg lg:text-xl text-cream">{v.title}</span>
                </div>
                <ArrowUpRight className="size-4 text-cream/40 group-hover:text-gold group-hover:rotate-12 transition" />
              </li>
            ))}
          </ul>

          <div className="mt-10 lg:mt-12">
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

export function Love() {
  return (
    <section className="py-16 md:py-28 lg:py-40 bg-mint/30 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6 lg:gap-8">
          <div>
            <SectionLabel>Customer Love</SectionLabel>
            <h2 className="mt-4 lg:mt-6 font-display text-3xl md:text-4xl lg:text-7xl tracking-tight max-w-2xl">
              Loved by the <span className="italic text-gold">community</span>.
            </h2>
          </div>
          <div className="flex items-center gap-6 lg:gap-8">
            <div>
              <div className="flex gap-1 text-gold">
                {[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-gold" />)}
              </div>
              <p className="mt-2 text-sm text-ink-soft"><span className="text-ink font-medium">4.9</span> average rating</p>
            </div>
            <div>
              <p className="font-display text-3xl lg:text-4xl">214+</p>
              <p className="text-sm text-ink-soft">happy guests</p>
            </div>
          </div>
        </div>

        <div className="mt-10 lg:mt-16 overflow-hidden">
          <motion.div
            className="flex gap-5 lg:gap-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            {[...reviews, ...reviews].map((r, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 lg:p-8 min-w-[260px] sm:min-w-[320px] lg:min-w-[340px] max-w-[380px] flex-none">
                <div className="flex gap-1 text-gold">
                  {[...Array(5)].map((_, j) => <Star key={j} className="size-3.5 fill-gold" />)}
                </div>
                <p className="mt-4 lg:mt-5 text-ink leading-relaxed font-serif text-base lg:text-xl">"{r.quote}"</p>
                <div className="mt-5 lg:mt-6 pt-5 lg:pt-6 border-t border-ink/10">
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

// ── Curated Collections — redesigned Catalog ──────────────────────────────────

const collections = [
  { name: "Signature Cakes", desc: "Elegant layered creations for life's milestones.", img: pDream, href: "/collection" },
  { name: "Celebration Cakes", desc: "Custom birthday, anniversary & graduation pieces.", img: catBirthday, href: "/custom-cakes" },
  { name: "Artisan Donuts", desc: "Brioche-soft, filled with handcrafted creams.", img: pLotusDonut, href: "/collection" },
  { name: "Macarons", desc: "Parisian shells, slow-aged for 24 hours.", img: pMacarons, href: "/collection" },
  { name: "Pastries & Cupcakes", desc: "Handcrafted each morning from finest ingredients.", img: pCheesecake, href: "/collection" },
  { name: "Brownies & Tea Cakes", desc: "Rich, comforting and impossible to resist.", img: pBento, href: "/collection" },
];

export function Catalog() {
  return (
    <section className="py-16 md:py-24 lg:py-40 bg-cream">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="mb-10 lg:mb-16">
          <SectionLabel>Curated Collections</SectionLabel>
          <h2 className="mt-4 lg:mt-6 font-display text-3xl md:text-4xl lg:text-7xl tracking-tight">
            A boutique <span className="italic text-gold">catalogue</span>
            <br className="hidden lg:block" /> of everyday luxuries.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
          {collections.map((col, i) => (
            <motion.a
              href={col.href}
              key={col.name}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={reveal}
              transition={{ delay: (i % 3) * 0.08 }}
              className="group block bg-white rounded-[22px] border border-black/[0.07] overflow-hidden shadow-sm hover:shadow-[0_12px_40px_-15px_rgba(0,0,0,0.14)] transition-all duration-500 cursor-pointer"
            >
              {/* Card image */}
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={col.img}
                  alt={col.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
              {/* Card content */}
              <div className="p-5 lg:p-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl lg:text-2xl text-ink">{col.name}</h3>
                  <p className="mt-1 text-sm text-ink-soft font-light leading-snug">{col.desc}</p>
                </div>
                <div className="flex-none size-9 mt-0.5 rounded-full border border-black/[0.08] flex items-center justify-center text-ink-soft group-hover:bg-[#2E4A3F] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                  <ArrowUpRight className="size-4" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Visit() {
  return (
    <section id="visit" className="py-16 md:py-28 lg:py-40 bg-mint/40">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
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
          <h2 className="mt-4 lg:mt-6 font-display text-4xl md:text-5xl lg:text-6xl tracking-tight">
            Visit our <span className="italic text-gold">bakery</span>.
          </h2>
          <p className="mt-5 lg:mt-6 text-ink-soft text-base lg:text-lg leading-relaxed max-w-md font-light">
            Step into the boutique. Take your time. Every dessert in front of you was made this morning.
          </p>

          <dl className="mt-10 lg:mt-12 space-y-6">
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

          <div className="mt-8 lg:mt-10 flex flex-wrap gap-3">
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

export function FinalCta() {
  return (
    <section className="py-16 md:py-28 lg:py-44 bg-cream relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-60 pointer-events-none"
        style={{ background: "radial-gradient(50% 60% at 50% 50%, color-mix(in oklab, var(--mint) 70%, transparent), transparent)" }}
      />
      <div className="relative mx-auto max-w-5xl px-5 md:px-8 lg:px-10 text-center">
        <SectionLabel>
          <span className="inline-flex justify-center w-full">Let's Create Together</span>
        </SectionLabel>
        <h2 className="mt-6 lg:mt-8 font-display text-4xl sm:text-5xl lg:text-8xl tracking-tight leading-[1.02]">
          Let's create something
          <br /> <span className="italic text-gold">sweet</span> together.
        </h2>
        <p className="mt-6 lg:mt-8 text-ink-soft text-base lg:text-lg max-w-xl mx-auto font-light leading-relaxed">
          From custom cakes to unforgettable celebrations, we're here to make every moment special.
        </p>
        <div className="mt-8 lg:mt-12 flex flex-wrap justify-center gap-4">
          <a href="https://wa.me/925140568007" className="btn-luxe">Order Now</a>
          <a href="/venue" className="btn-ghost">Book Celebration</a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-cream/70 pt-14 lg:pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 lg:gap-12">
          <div className="sm:col-span-2">
            <p className="font-display text-3xl text-cream">Blanco</p>
            <p className="eyebrow text-cream/50 mt-2">Bake Shop · Wah</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              A boutique bakery for the moments worth remembering. Handcrafted, daily, with care.
            </p>
          </div>
          <div>
            <p className="eyebrow text-cream/50">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href="/collection" className="hover:text-gold transition">Signature Collection</a></li>
              <li><a href="/custom-cakes" className="hover:text-gold transition">Custom Cakes</a></li>
              <li><a href="/venue" className="hover:text-gold transition">Celebration Venue</a></li>
              <li><a href="/visit" className="hover:text-gold transition">Visit Us</a></li>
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
        <div className="mt-12 lg:mt-16 pt-8 border-t border-cream/10 flex flex-wrap items-center justify-between gap-4 text-xs text-cream/40">
          <p>© {new Date().getFullYear()} Blanco Bake Shop. Crafted with care in Wah.</p>
          <p className="eyebrow">Premium · Handcrafted · Daily</p>
        </div>
      </div>
    </footer>
  );
}
