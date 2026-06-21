import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, MessageCircle, Mail, Clock } from "lucide-react";
import { Nav, Footer } from "@/components/sections";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Blanco Bake Shop — Wah" },
      {
        name: "description",
        content:
          "Get in touch with Blanco Bake Shop in Wah. Call (051) 4568007, message on WhatsApp, or visit QPMJ+X8V.",
      },
      { property: "og:title", content: "Contact Blanco Bake Shop" },
      {
        property: "og:description",
        content: "Plan a celebration, design a cake, or just say hello.",
      },
    ],
  }),
  component: ContactPage,
});

const contactItems = [
  {
    icon: Phone,
    label: "Call us",
    value: "(051) 4568007",
    href: "tel:+925140568007",
    action: "Call now",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Fastest reply, daily",
    href: "https://wa.me/925140568007",
    action: "Send a message",
  },
  {
    icon: MapPin,
    label: "Visit",
    value: "QPMJ+X8V, Wah",
    href: "https://maps.google.com/?q=QPMJ%2BX8V+Wah",
    action: "Get directions",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@blancobakeshop.com",
    href: "mailto:hello@blancobakeshop.com",
    action: "Write to us",
  },
];

function ContactPage() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <Nav />
      <PageHero
        eyebrow="Get in Touch"
        title={
          <>
            Plan a <span className="italic text-gold">celebration</span>,
            <br /> design a cake, or simply say hello.
          </>
        }
        description="Our team is here daily. For custom orders, WhatsApp is the fastest way to reach us."
      />

      <section className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-ink/10 rounded-3xl overflow-hidden border border-ink/10">
            {contactItems.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="bg-cream p-10 flex flex-col gap-5 min-h-[220px] group hover:bg-mint/40 transition-colors duration-500"
              >
                <c.icon className="size-6 text-gold" strokeWidth={1.4} />
                <div className="mt-auto">
                  <p className="eyebrow text-ink-soft">{c.label}</p>
                  <p className="mt-2 font-display text-2xl leading-tight">{c.value}</p>
                  <p className="mt-4 text-xs eyebrow text-gold group-hover:translate-x-1 transition">
                    {c.action} →
                  </p>
                </div>
              </a>
            ))}
          </div>

          <aside className="lg:col-span-5 glass-card rounded-3xl p-10">
            <p className="eyebrow text-gold">Bakery Hours</p>
            <ul className="mt-6 space-y-4 text-base">
              {[
                ["Monday — Thursday", "11:00 — 23:00"],
                ["Friday", "11:00 — 23:30"],
                ["Saturday — Sunday", "10:00 — 00:00"],
              ].map(([d, h]) => (
                <li key={d} className="flex items-center justify-between py-3 border-b border-ink/10">
                  <span className="text-ink-soft">{d}</span>
                  <span className="font-display text-lg">{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex items-start gap-4">
              <Clock className="size-5 text-gold mt-1" strokeWidth={1.4} />
              <p className="text-sm text-ink-soft leading-relaxed">
                Custom cake orders require a minimum of 48 hours notice. Multi-tier and
                celebration cakes, one week.
              </p>
            </div>
            <a
              href="https://wa.me/925140568007"
              className="btn-luxe w-full mt-10"
            >
              Start an Order on WhatsApp
            </a>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}
