import Image from "next/image";
import Link from "next/link";
import { LANDING_COPY } from "./landing-copy";

export function BrandLink() {
  return (
    <Link
      href="/"
      className="inline-flex min-h-(--control-size) w-fit min-w-0 max-w-full items-center rounded-(--radius-small)"
    >
      <Image
        src="/logo-light.svg"
        alt={LANDING_COPY.brand}
        width={4445}
        height={1050}
        className="h-auto w-44 max-w-full [display:var(--logo-light-display)]"
      />
      <Image
        src="/logo-dark.svg"
        alt={LANDING_COPY.brand}
        width={4445}
        height={1050}
        className="h-auto w-44 max-w-full [display:var(--logo-dark-display)]"
      />
    </Link>
  );
}
