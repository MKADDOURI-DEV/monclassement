import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const BASE =
  "group flex h-12 w-full items-center justify-between gap-3 rounded-full bg-foreground ps-6 pe-2 transition-all duration-500 hover:bg-primary disabled:cursor-not-allowed disabled:bg-foreground/20";

/**
 * Primary booking CTA: full-width ink button that turns clay on hover.
 * With `href` it renders a real link (same look), opened in a new tab.
 */
export default function BookingDotsButton({ children, onClick, disabled, type = "button", className, href }) {
  const content = (
    <>
      <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.18em] text-background">
        {children}
      </span>
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background/15 transition-transform duration-500 group-hover:bg-background/25 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
        <ArrowRight className="h-3.5 w-3.5 text-background rtl:rotate-180" />
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={cn(BASE, className)}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cn(BASE, className)}>
      {content}
    </button>
  );
}
