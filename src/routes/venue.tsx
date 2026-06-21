import { createFileRoute } from "@tanstack/react-router";
import { Nav, Venue, Love, FinalCta, Footer } from "@/components/sections";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/venue")({
  head: () => ({
    meta: [
      { title: "Celebration Venue — Blanco Bake Shop" },
      {
        name: "description",
        content:
          "A complimentary celebration venue in Wah for birthdays, anniversaries, graduations, bride-to-be events and family gatherings.",
      },
      { property: "og:title", content: "Celebration Venue — Blanco Bake Shop" },
      {
        property: "og:description",
        content: "Complimentary venue space for life's most meaningful moments.",
      },
    ],
  }),
  component: VenuePage,
});

function VenuePage() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <Nav />
      <PageHero
        eyebrow="Complimentary Venue"
        title={
          <>
            Celebrate <span className="italic text-gold">with us</span>.
          </>
        }
        description="A beautifully styled space, offered complimentary with every Blanco celebration cake — small, intimate, and entirely yours."
      />
      <Venue />
      <Love />
      <FinalCta />
      <Footer />
    </main>
  );
}
