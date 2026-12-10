import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";

const base =
  "group/btn inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const variants = {
  primary:
    "bg-brand text-black hover:shadow-[0_0_32px_rgba(57,255,20,0.45)] hover:-translate-y-0.5",
  secondary:
    "border border-white/15 bg-white/[0.03] text-white hover:border-brand/60 hover:bg-brand/5 hover:-translate-y-0.5",
};

/**
 * Reusable CTA link. External URLs open in a new tab.
 * variant: "primary" | "secondary"
 */
export default function ArrowButton({ href, children, variant = "primary", icon, className = "" }) {
  const external = /^https?:\/\//.test(href);
  const Icon = icon === "book" ? BookOpen : ArrowUpRight;
  const content = (
    <>
      {variant === "secondary" && icon === "book" && (
        <Icon size={16} className="text-brand" aria-hidden />
      )}
      <span>{children}</span>
      {!(variant === "secondary" && icon === "book") && (
        <span
          className={`grid h-6 w-6 place-items-center rounded-full ${
            variant === "primary" ? "bg-black/80 text-brand" : "bg-brand/15 text-brand"
          }`}
        >
          <ArrowUpRight
            size={14}
            aria-hidden
            className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
          />
        </span>
      )}
    </>
  );
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
