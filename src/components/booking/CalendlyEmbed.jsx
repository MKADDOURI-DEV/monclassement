import { config } from "@/content/config";

/**
 * Calendly inline embed as a plain iframe on the exact public booking URL,
 * present in the server-rendered HTML (no click, script or animation needed).
 */
export default function CalendlyEmbed() {
  const url = config.booking.calendlyUrl;

  return (
    <div>
      <iframe
        title="Calendly"
        src={url}
        width="100%"
        height="760"
        frameBorder="0"
        className="w-full rounded-[18px] border-0 bg-white"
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
