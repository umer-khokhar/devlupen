import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { LANDING_COPY } from "./landing-copy";

export function BrandLink({ compact = false }: { compact?: boolean }) {
  const imageClass = cn("h-auto max-w-full", compact ? "w-32" : "w-40");

  return (
    <Link
      href="/"
      className="inline-flex min-h-(--control-size) w-fit min-w-0 max-w-full items-center rounded-(--radius-small)"
    >
      <Image
        src="/logo-light.svg"
        alt={LANDING_COPY.brand}
        width={1915}
        height={450}
        className={cn(imageClass, "[display:var(--logo-light-display)]")}
      />
      <Image
        src="/logo-dark.svg"
        alt={LANDING_COPY.brand}
        width={1981}
        height={450}
        className={cn(imageClass, "[display:var(--logo-dark-display)]")}
      />
    </Link>
  );
}
