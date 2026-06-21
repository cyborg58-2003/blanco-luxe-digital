import { createFileRoute } from "@tanstack/react-router";
import { Nav, Custom, Love, FinalCta, Footer } from "@/components/sections";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/custom-cakes")({
  head: () => ({
    meta: [
      { title: "Custom Cakes — Blanco Bake Shop" },
      {
        name: "description",
        content:
          "Custom celebration cakes for birthdays, anniversaries, graduations and bride-to-be events, designed and baked by Blanco in Wah.",
      },
      { property: "og:title", content: "Custom Cakes — Blanco Bake Shop" },
      {
        property: "og:description",
        content: "Every celebration deserves something extraordinary. Request a custom design.",
      },
    ],
  }),
  component: CustomCakesPage,
});

function CustomCakesPage() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <Nav />
      <PageHero
        eyebrow="Custom Cake Experience"
        title={
          <>
            Every celebration deserves
            <br /> something <span className="italic text-gold">extraordinary</span>.
          </>
        }
        description="From the first sketch to the final flourish, your celebration cake is designed around you — and only you."
      />
      <Custom />
      <Love />
      <FinalCta />
      <Footer />
    </main>
  );
}
