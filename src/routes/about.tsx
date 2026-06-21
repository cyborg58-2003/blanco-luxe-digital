import { createFileRoute } from "@tanstack/react-router";
import { Nav, Experience, Love, FinalCta, Footer } from "@/components/sections";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Blanco — A Boutique Bakery in Wah" },
      {
        name: "description",
        content:
          "Blanco is a boutique bakery in Wah, Pakistan, dedicated to handcrafted desserts, custom celebration cakes and beautifully styled moments.",
      },
      { property: "og:title", content: "About Blanco — A Boutique Bakery in Wah" },
      {
        property: "og:description",
        content: "Handcrafted, daily, with care. The story behind Blanco.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <Nav />
      <PageHero
        eyebrow="Our Story"
        title={
          <>
            Quietly perfecting
            <br /> the <span className="italic text-gold">sweet</span> things.
          </>
        }
        description="Blanco began as a small studio in Wah with a single belief: that the moments worth celebrating deserve to be made by hand."
      />

      <section className="py-24 lg:py-32 bg-cream">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 grid md:grid-cols-2 gap-12">
          <div>
            <p className="eyebrow text-gold">Philosophy</p>
            <h2 className="mt-4 font-display text-3xl lg:text-4xl leading-tight">
              Less, but better.
            </h2>
            <p className="mt-6 text-ink-soft leading-relaxed">
              Every cake leaves our kitchen because it would have been served at our own
              table. No shortcuts, no fillers, no apologies — just slow, intentional
              craft.
            </p>
          </div>
          <div>
            <p className="eyebrow text-gold">Promise</p>
            <h2 className="mt-4 font-display text-3xl lg:text-4xl leading-tight">
              A boutique, not a factory.
            </h2>
            <p className="mt-6 text-ink-soft leading-relaxed">
              We bake in small batches. We choose ingredients we'd serve our families.
              And we treat every order — from a single bento to a five-tier centerpiece —
              with the same quiet obsession.
            </p>
          </div>
        </div>
      </section>

      <Experience />
      <Love />
      <FinalCta />
      <Footer />
    </main>
  );
}
