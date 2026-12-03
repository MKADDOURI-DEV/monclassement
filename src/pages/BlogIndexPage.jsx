import { Link } from "@tanstack/react-router";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import { Breadcrumbs } from "@/components/content/ContentPage";
import { ARTICLES, GUIDES } from "@/content/blog";

export default function BlogIndexPage() {
  return (
    <SiteShell lang="fr">
      <PageHero
        eyebrow="Blog"
        title="Classement hôtelier, loi 80-14 et qualité de service"
        lead="Guides pratiques pour les exploitants d'établissements d'hébergement touristique au Maroc : réglementation, classement, audit et visite mystère."
      />
      <Breadcrumbs items={[{ name: "Accueil", to: "/" }, { name: "Blog" }]} />

      <section className="bg-background py-14 md:py-20">
        <div className="container-lux">
          <h2 className="font-heading text-[26px] text-foreground md:text-[30px]">Guides essentiels</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                to={guide.path}
                className="rounded-[20px] border border-border bg-card p-6 transition-colors hover:border-primary"
              >
                <h3 className="font-heading text-[20px] leading-snug text-foreground">{guide.h1}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{guide.description}</p>
              </Link>
            ))}
          </div>

          <h2 className="mt-16 font-heading text-[26px] text-foreground md:text-[30px]">Tous les articles</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((article) => (
              <Link
                key={article.slug}
                to={`/blog/${article.slug}`}
                className="flex flex-col rounded-[20px] border border-border bg-card p-6 transition-colors hover:border-primary"
              >
                <span className="font-ui text-[9.5px] uppercase tracking-[0.22em] text-primary">
                  {article.category} · {article.readMinutes} min
                </span>
                <h3 className="mt-3 font-heading text-[19px] leading-snug text-foreground">{article.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{article.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        lang="fr"
        title="Une question sur votre établissement ?"
        text="Notre équipe vous répond sur le classement, la conformité et la qualité de service."
        primary="Nous contacter"
        secondary="Planifier un échange"
        secondaryKey="booking"
      />
    </SiteShell>
  );
}
