import { useEffect, useState } from "react";
import { config } from "@/content/config";

/**
 * Calendly inline embed as a plain iframe (no third-party script to load).
 * The iframe is rendered client side only, once the page's host name is known.
 */
export default function CalendlyEmbed({ lang = "fr" }) {
  const url = config.booking.calendlyUrl;
  const [src, setSrc] = useState("");

  useEffect(() => {
    const params = new URLSearchParams({
      embed_domain: window.location.hostname,
      embed_type: "Inline",
      hide_gdpr_banner: "1",
    });
    setSrc(`${url}?${params.toString()}`);
  }, [url, lang]);

  return (
    <div>
      {src ? (
        <iframe
          title="Calendly"
          src={src}
          loading="lazy"
          className="w-full rounded-[18px] border-0"
          style={{ minWidth: 320, height: 720 }}
        />
      ) : (
        <div style={{ minWidth: 320, height: 720 }} />
      )}
      <p className="mt-3 text-center text-[12px] text-muted-foreground">
        <a href={url} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
          {url.replace("https://", "")}
        </a>
      </p>
    </div>
  );
}
