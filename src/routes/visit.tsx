import { createFileRoute } from "@tanstack/react-router";
import { Nav, Visit, Footer } from "@/components/sections";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/visit")({
  head: () => ({
    meta: [
      { title: "Visit Blanco Bake Shop — Wah, Pakistan" },
      {
        name: "description",
        content:
          "Visit Blanco Bake Shop at QPMJ+X8V, Wah. Open daily. Call (051) 4568007 or order on WhatsApp.",
      },
      { property: "og:title", content: "Visit Blanco Bake Shop — Wah, Pakistan" },
      {
        property: "og:description",
        content: "Step into our boutique bakery in Wah. Open daily.",
      },
    ],
  }),
  component: VisitPage,
});

function VisitPage() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <Nav />
      <PageHero
        eyebrow="Visit Blanco"
        title={
          <>
            Step inside the <span className="italic text-gold">boutique</span>.
          </>
        }
        description="Take your time. Every dessert in front of you was made this morning."
      />
      <Visit />
      <Footer />
    </main>
  );
}
