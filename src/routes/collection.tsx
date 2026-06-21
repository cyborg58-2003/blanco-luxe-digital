import { createFileRoute } from "@tanstack/react-router";
import { Nav, Collection, Catalog, FinalCta, Footer } from "@/components/sections";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/collection")({
  head: () => ({
    meta: [
      { title: "Signature Collection — Blanco Bake Shop" },
      {
        name: "description",
        content:
          "Explore Blanco's signature collection — dream cakes, bento cakes, filled donuts, macarons, lava cakes and more, handcrafted daily in Wah.",
      },
      { property: "og:title", content: "Signature Collection — Blanco Bake Shop" },
      {
        property: "og:description",
        content: "Our most loved handcrafted creations, made fresh every morning.",
      },
    ],
  }),
  component: CollectionPage,
});

function CollectionPage() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <Nav />
      <PageHero
        eyebrow="Signature Collection"
        title={
          <>
            Handcrafted <span className="italic text-gold">creations</span>,
            <br /> made fresh every morning.
          </>
        }
        description="A curated edit of the desserts our guests return for — each made by hand, every single morning."
      />
      <Collection />
      <Catalog />
      <FinalCta />
      <Footer />
    </main>
  );
}
