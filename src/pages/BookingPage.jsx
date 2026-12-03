import { Clock, Mail, Phone } from "lucide-react";
import { getContent } from "@/content";
import { config } from "@/content/config";
import SiteShell from "@/components/site/SiteShell";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import CalendlyEmbed from "@/components/booking/CalendlyEmbed";

export default function BookingPage({ lang }) {
  const c = getContent(lang);
  const page = c.booking;

  const help = [
    { icon: Mail, label: c.contact.info.emailLabel, value: config.contact.email, href: `mailto:${config.contact.email}` },
    {
      icon: Phone,
      label: c.contact.info.phoneLabel,
      value: config.contact.phone,
      href: `tel:${config.contact.phoneHref}`,
      ltr: true,
    },
    { icon: Clock, label: page.side.hours, value: config.contact.hours[lang] || config.contact.hours.fr },
  ].filter((item) => Boolean(item.value));

  return (
    <SiteShell lang={lang}>
      <PageHero eyebrow={page.hero.eyebrow} title={page.hero.title} lead={page.hero.lead} />

      <section className="bg-background py-12 md:py-16">
        <div className="container-lux">
          <Reveal>
            <div className="rounded-[26px] border border-border bg-card p-3 md:p-5">
              <CalendlyEmbed lang={lang} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-brand-light py-14 md:py-20">
        <div className="container-lux grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-start lg:gap-16">
          <Reveal>
            <ol className="space-y-5">
              {page.steps.items.map((item, index) => (
                <li key={item.title} className="border-t border-border pt-4 first:border-t-0 first:pt-0">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-heading text-[17px] leading-snug text-foreground">{item.title}</h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">{item.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-[20px] border border-border bg-card p-6">
              <h3 className="font-heading text-[19px] text-foreground">{page.side.title}</h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{page.side.text}</p>
              <ul className="mt-5 space-y-3.5">
                {help.map((item) => (
                  <li key={item.label} className="flex items-start gap-2.5">
                    <item.icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <div>
                      <div className="font-ui text-[9px] uppercase tracking-[0.22em] text-muted-foreground">{item.label}</div>
                      {item.href ? (
                        <a
                          href={item.href}
                          dir={item.ltr ? "ltr" : undefined}
                          className="mt-0.5 block text-[13px] text-foreground transition-colors hover:text-primary"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div className="mt-0.5 text-[13px] text-foreground">{item.value}</div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
