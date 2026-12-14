import Link from "next/link";
import { BrandLink } from "../shared/brand-link";
import { FOOTER_COPY } from "./footer-copy";

export function Footer() {
  return (
    <footer id="footer" className="bg-(--bg)">
      <div className="mx-auto w-full max-w-(--content-width) px-(--gutter)">
        <div className="grid items-start gap-3 border-t border-(--line) py-8 min-[900px]:grid-cols-[minmax(0,1fr)_auto] min-[900px]:items-center min-[900px]:py-10">
          <div className="min-w-0">
            <BrandLink />
            <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-pretty text-(--muted)">
              {FOOTER_COPY.description}
            </p>
          </div>
          <nav aria-label={FOOTER_COPY.navigation}>
            <ul className="flex flex-wrap gap-6 min-[900px]:gap-10">
              {FOOTER_COPY.links.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    prefetch={false}
                    className="group inline-flex min-h-(--control-size) items-center gap-3 rounded-sm bg-(--bg) text-sm/normal hover:text-(--accent-text) hover:underline hover:underline-offset-4"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="border-t border-(--line) py-5 text-xs text-(--muted)">{FOOTER_COPY.copyright}</p>
      </div>
    </footer>
  );
}
