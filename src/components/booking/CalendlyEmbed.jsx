import { config } from "@/content/config";

function embedHost() {
  try {
    return new URL(config.brand.siteUrl).hostname;
  } catch {
    return "localhost";
  }
}

/**
 * Calendly inline embed as a plain iframe, present in the server-rendered HTML:
 * it loads with the page, without any click, script or scroll animation.
 */
export default function CalendlyEmbed() {
  const url = config.booking.calendlyUrl;
  const params = new URLSearchParams({
    embed_domain: embedHost(),
    embed_type: "Inline",
    hide_gdpr_banner: "1",
  });

  return (
    <div>
      <iframe
        title="Calendly"
        src={`${url}?${params.toString()}`}
        className="w-full rounded-[18px] border-0"
        style={{ minWidth: 320, height: 760 }}
      />
      <p className="mt-3 text-center text-[12px] text-muted-foreground">
        <a href={url} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
          {url.replace("https://", "")}
        </a>
      </p>
    </div>
  );
}
