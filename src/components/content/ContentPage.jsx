import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import { ARTICLES, DISCLAIMER, PUBLISHED, SOURCES, getArticle } from "@/content/blog";

/** Targets for the `related` keys used in blog.js. */
const RELATED = {
  loi: { label: "Loi 80-14 au Maroc : cadre et conformité", to: "/loi-80-14" },
  audit: { label: "Audit hôtelier au Maroc", to: "/audit-hotelier-maroc" },
  classement: { label: "Classement hôtelier au Maroc", to: "/classement-hotelier-maroc" },
  accompagnement: { label: "Accompagnement au classement hôtelier", to: "/services/accompagnement" },
  visite: { label: "Visite mystère hôtel au Maroc", to: "/services/visite-mystere" },
  plan: { label: "Plan d'action correctif hôtelier", to: "/services/plan-action" },
  formation: { label: "Formation du personnel hôtelier", to: "/services/formation" },
};

function resolveRelated(key) {
  if (key.startsWith("article:")) {
    const article = getArticle(key.slice(8));
    return article ? { label: article.title, to: `/blog/${article.slug}` } : null;
  }
  return RELATED[key] || null;
}

/** Renders [text](/path) as internal links. */
export function Inline({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    return (
      <Link key={index} to={match[2]} className="text-primary underline underline-offset-4 hover:no-underline">
        {match[1]}
      </Link>
    );
  });
}

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Fil d'Ariane" className="border-b border-border bg-background">
      <ol className="container-lux flex flex-wrap items-center gap-1.5 py-3 text-[12px] text-muted-foreground">
        {items.map((item, index) => (
          <li key={item.to || item.name} className="flex items-center gap-1.5">
            {index > 0 ? <ChevronRight className="h-3 w-3" aria-hidden /> : null}
            {item.to ? (
              <Link to={item.to} className="hover:text-primary">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Shared layout for the French guides and blog articles.
 * One H1 (hero), H2 per section, FAQ, related links and a closing CTA.
 */
export default function ContentPage({ page, crumbs, meta, showSources = true }) {
  const related = (page.related || []).map(resolveRelated).filter(Boolean);

  return (
    <SiteShell lang="fr">
      <PageHero
        eyebrow={page.eyebrow || page.category}
        title={page.h1 || page.title}
        lead={page.lead}
        meta={meta}
      />
      <Breadcrumbs items={crumbs} />

      <article className="bg-background py-14 md:py-20">
        <div className="container-lux grid gap-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20">
          <div className="max-w-[720px]">
            {page.sections.map((section) => (
              <section key={section.h2} className="mb-12">
                <h2 className="font-heading text-[26px] leading-tight text-foreground md:text-[30px]">
                  {section.h2}
                </h2>
                {(section.p || []).map((text) => (
                  <p key={text} className="mt-4 text-[15px] leading-[1.9] text-muted-foreground">
                    <Inline text={text} />
                  </p>
                ))}
                {section.items ? (
                  <ul className="mt-4 space-y-2.5">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] leading-[1.8] text-muted-foreground">
                        <span className="mt-[11px] h-px w-4 shrink-0 bg-primary" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            {page.faq?.length ? (
              <section className="mb-12" aria-labelledby="faq-title">
                <h2 id="faq-title" className="font-heading text-[26px] leading-tight text-foreground md:text-[30px]">
                  Questions fréquentes
                </h2>
                <div className="mt-5 divide-y divide-border border-y border-border">
                  {page.faq.map((item) => (
                    <details key={item.q} className="group py-4">
                      <summary className="cursor-pointer list-none font-heading text-[18px] text-foreground">
                        <h3 className="inline">{item.q}</h3>
                      </summary>
                      <p className="mt-3 text-[15px] leading-[1.85] text-muted-foreground">{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            {showSources ? (
              <section className="mb-8 rounded-[18px] border border-border bg-card p-6">
                <h2 className="font-heading text-[19px] text-foreground">Sources officielles</h2>
                <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-muted-foreground">
                  {SOURCES.map((source) => (
                    <li key={source.label}>{source.label}</li>
                  ))}
                </ul>
                <p className="mt-3 text-[12.5px] text-muted-foreground">
                  Textes publiés au Bulletin officiel, consultables sur le site du ministère chargé du
                  tourisme (mtaess.gov.ma) et sur adala.justice.gov.ma. Dernière vérification : {PUBLISHED}.
                </p>
              </section>
            ) : null}

            <p className="text-[12.5px] leading-relaxed text-muted-foreground">{DISCLAIMER}</p>
          </div>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-[20px] border border-border bg-brand-light p-6">
              <h2 className="font-heading text-[19px] text-foreground">Pour aller plus loin</h2>
              <ul className="mt-4 space-y-3">
                {related.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-[13.5px] leading-snug text-foreground hover:text-primary">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/rendez-vous" className="btn-bone sheen mt-6 inline-flex">
                Planifier un échange
              </Link>
            </div>
          </aside>
        </div>
      </article>

      <CtaBand
        lang="fr"
        title="Évaluer votre établissement avec méthode"
        text="Parlons de votre situation : diagnostic, audit hôtelier ou préparation de votre classement. Sans engagement."
        primary="Demander un accompagnement"
        secondary="Demander un audit hôtelier"
        secondaryKey="contact"
      />
    </SiteShell>
  );
}

export { ARTICLES };
