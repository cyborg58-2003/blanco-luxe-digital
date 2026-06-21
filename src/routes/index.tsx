import { createFileRoute } from "@tanstack/react-router";
import {
  Nav,
  Hero,
  Collection,
  Experience,
  Custom,
  Venue,
  Love,
  Catalog,
  Visit,
  FinalCta,
  Footer,
} from "@/components/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Blanco Bake Shop — Crafted For Life's Sweetest Moments" },
      {
        name: "description",
        content:
          "Premium cakes, handcrafted desserts and custom celebrations in Wah, Pakistan. Freshly baked daily with a complimentary celebration venue.",
      },
      { property: "og:title", content: "Blanco Bake Shop — Luxury Cakes in Wah" },
      {
        property: "og:description",
        content:
          "Luxury bakery in Wah. Custom cakes, signature desserts, and a complimentary celebration venue.",
      },
    ],
  }),
  component: Index,
});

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
