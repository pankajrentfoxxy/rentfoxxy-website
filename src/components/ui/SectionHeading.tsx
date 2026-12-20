import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

export function Eyebrow({ children, dark, className }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em]",
        dark ? "text-brand-300" : "text-brand-600",
        className,
      )}
    >
      <span aria-hidden className={cn("h-px w-6", dark ? "bg-brand-300/60" : "bg-brand-500/60")} />
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "center",
  dark,
  as: Tag = "h2",
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <Eyebrow dark={dark} className={align === "center" ? "justify-center" : undefined}>
          {eyebrow}
        </Eyebrow>
      )}
      <Tag
        id={id}
        className={cn(
          "mt-4 text-3xl font-semibold leading-[1.1] sm:text-4xl lg:text-[2.75rem]",
          dark ? "text-white" : "text-ink-950",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-ink-300" : "text-ink-500")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
