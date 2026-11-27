import { useState } from "react";
import { Send } from "lucide-react";
import { contactMessage, whatsappTextHref } from "@/lib/booking";

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-[14px] text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15";

export default function ContactForm({ c, status, setStatus }) {
  const f = c.ui.form;
  const pillars = c.servicesPage.pillars;
  // Link of the last prepared WhatsApp message, kept so the visitor can reopen it.
  const [whatsappLink, setWhatsappLink] = useState("");
  const [values, setValues] = useState({
    name: "",
    hotel: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const update = (key) => (event) => {
    setValues((prev) => ({ ...prev, [key]: event.target.value }));
    setStatus("idle");
  };

  // Synchronous on purpose: WhatsApp opens inside the visitor's click, so the
  // browser never treats it as a blocked pop-up. Nothing is sent to the server.
  const onSubmit = (event) => {
    event.preventDefault();

    if (!values.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()) || !values.message.trim()) {
      setStatus("invalid");
      return;
    }

    const href = whatsappTextHref(
      contactMessage(c.contact.whatsappMessage, {
        name: values.name,
        hotel: values.hotel,
        email: values.email,
        phone: values.phone,
        service: values.service,
        message: values.message,
      })
    );
    setWhatsappLink(href);
    window.open(href, "_blank", "noopener,noreferrer");
    setStatus("sent");
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label className="font-ui text-[10px] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="cf-name">
          {f.name} *
        </label>
        <input
          id="cf-name"
          maxLength={120}
          className={`mt-2 ${inputClass}`}
          value={values.name}
          onChange={update("name")}
          autoComplete="name"
          required
        />
      </div>
      <div>
        <label className="font-ui text-[10px] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="cf-hotel">
          {f.hotel}
        </label>
        <input
          id="cf-hotel"
          maxLength={160}
          className={`mt-2 ${inputClass}`}
          value={values.hotel}
          onChange={update("hotel")}
          autoComplete="organization"
        />
      </div>
      <div>
        <label className="font-ui text-[10px] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="cf-email">
          {f.email} *
        </label>
        <input
          id="cf-email"
          maxLength={160}
          type="email"
          className={`mt-2 ${inputClass}`}
          value={values.email}
          onChange={update("email")}
          autoComplete="email"
          required
        />
      </div>
      <div>
        <label className="font-ui text-[10px] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="cf-phone">
          {f.phone}
        </label>
        <input
          id="cf-phone"
          maxLength={40}
          type="tel"
          dir="ltr"
          className={`mt-2 ${inputClass}`}
          value={values.phone}
          onChange={update("phone")}
          autoComplete="tel"
        />
      </div>
      <div className="sm:col-span-2">
        <label className="font-ui text-[10px] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="cf-service">
          {f.service}
        </label>
        <select
          id="cf-service"
          className={`mt-2 ${inputClass}`}
          value={values.service}
          onChange={update("service")}
        >
          <option value="">{f.select}</option>
          {pillars.map((pillar) => (
            <option key={pillar.no} value={pillar.title}>
              {pillar.title}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="font-ui text-[10px] uppercase tracking-[0.2em] text-muted-foreground" htmlFor="cf-message">
          {f.message} *
        </label>
        <textarea
          id="cf-message"
          maxLength={4000}
          rows={5}
          className={`mt-2 ${inputClass} resize-none`}
          value={values.message}
          onChange={update("message")}
          required
        />
      </div>

      {status === "invalid" ? (
        <p role="alert" className="sm:col-span-2 text-[13px] text-destructive">{f.validationError}</p>
      ) : null}
      {status === "sent" ? (
        <div role="status" className="sm:col-span-2 border-s-2 border-accent ps-4 text-[13px] leading-relaxed text-foreground/80">
          <p>{f.sent}</p>
          {whatsappLink ? (
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-semibold text-primary underline underline-offset-4">
              {f.reopen}
            </a>
          ) : null}
        </div>
      ) : null}

      <div className="sm:col-span-2">
        <button type="submit" className="btn-gold w-full sm:w-auto">
          {f.submit}
          <Send className="h-3.5 w-3.5 rtl:rotate-180" />
        </button>
        <p className="mt-4 text-[11.5px] leading-relaxed text-muted-foreground">{f.note}</p>
      </div>
    </form>
  );
}