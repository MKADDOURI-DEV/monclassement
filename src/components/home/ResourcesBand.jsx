import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/site/SectionHeading";

const LINKS = [
  { to: "/loi-80-14", title: "Loi 80-14 Maroc", text: "Le cadre applicable aux établissements touristiques." },
  { to: "/classement-hotelier-maroc", title: "Classement hôtelier", text: "Normes, procédure et préparation du dossier." },
  { to: "/services/visite-mystere", title: "Visite mystère hôtel", text: "Le parcours client évalué de bout en bout." },
  { to: "/audit-hotelier-maroc", title: "Audit hôtelier", text: "Diagnostic, non-conformités et plan d'action." },
  { to: "/services/accompagnement", title: "Accompagnement au classement", text: "Préparation, formation et suivi des actions." },
  { to: "/blog", title: "Le blog", text: "Guides pratiques et réponses aux questions fréquentes." },
];

/** French-only internal-linking block from the homepage to the main SEO pages. */
export default function ResourcesBand() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container-lux">
        <SectionHeading
          eyebrow="Ressources"
          title="Classement, loi 80-14, audit et visite mystère"
          lead="Les réponses essentielles pour préparer votre établissement, sans jargon."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group rounded-[20px] border border-border bg-card p-6 transition-colors hover:border-primary"
            >
              <h3 className="flex items-center justify-between font-heading text-[19px] text-foreground">
                {item.title}
                <ArrowUpRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-0.5" />
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{item.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
