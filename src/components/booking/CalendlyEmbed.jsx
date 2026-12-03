import { useEffect, useRef } from "react";
import { config } from "@/content/config";

const WIDGET_SRC = "https://assets.calendly.com/assets/external/widget.js";
const WIDGET_CSS = "https://assets.calendly.com/assets/external/widget.css";

/** Calendly inline widget: loads Calendly's script once, client side only. */
export default function CalendlyEmbed({ lang = "fr" }) {
  const ref = useRef(null);
  const url = config.booking.calendlyUrl;

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof document === "undefined") return undefined;

    if (!document.querySelector(`link[href="${WIDGET_CSS}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = WIDGET_CSS;
      document.head.appendChild(link);
    }

    const init = () => {
      if (window.Calendly && node && !node.querySelector("iframe")) {
        window.Calendly.initInlineWidget({ url: `${url}?hide_gdpr_banner=1&locale=${lang}`, parentElement: node });
      }
    };

    if (window.Calendly) {
      init();
    } else {
      let script = document.querySelector(`script[src="${WIDGET_SRC}"]`);
      if (!script) {
        script = document.createElement("script");
        script.src = WIDGET_SRC;
        script.async = true;
        document.body.appendChild(script);
      }
      script.addEventListener("load", init);
      return () => script.removeEventListener("load", init);
    }
    return undefined;
  }, [url, lang]);

  return (
    <div>
      <div ref={ref} className="calendly-inline-widget" style={{ minWidth: 320, height: 700 }} />
      <noscript>
        <a href={url} target="_blank" rel="noopener noreferrer">{url}</a>
      </noscript>
    </div>
  );
}
