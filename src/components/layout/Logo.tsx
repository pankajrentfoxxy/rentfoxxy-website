import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ dark, className, priority }: { dark?: boolean; className?: string; priority?: boolean }) {
  const { logo } = siteConfig;
  return (
    <Link href="/" aria-label={`${siteConfig.name} — home`} className={cn("inline-flex shrink-0 items-center", className)}>
      <Image
        src={dark ? logo.srcOnDark : logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        priority={priority}
        className="h-9 w-auto"
      />
    </Link>
  );
}
