"use client";

import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { HEADER_COPY } from "./header-copy";

const navLinkClass =
  "inline-flex min-h-(--control-size) items-center rounded-(--radius-small) px-3 text-sm font-medium text-(--muted) hover:bg-(--surface-2) hover:text-(--text) motion-safe:transition-colors";

export function DesktopNavigation() {
  const navigation = useRef<HTMLElement>(null);

  return (
    <NavigationMenu.Root
      ref={navigation}
      aria-label={HEADER_COPY.navigation}
      className="hidden min-[900px]:block"
    >
      <NavigationMenu.List className="flex items-center gap-1">
        <NavigationMenu.Item>
          <NavigationMenu.Trigger
            className={cn(navLinkClass, "cursor-pointer gap-1.5 data-popup-open:bg-(--surface-2) data-popup-open:text-(--text)")}
          >
            {HEADER_COPY.learningPath.label}
            <NavigationMenu.Icon className="data-popup-open:rotate-180 motion-safe:transition-transform">
              <ChevronDown size={14} aria-hidden="true" />
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <ul className="grid w-64 gap-1 p-2">
              {HEADER_COPY.learningLinks.map(({ href, label, description, icon: Icon }) => (
                <li key={href}>
                  <NavigationMenu.Link
                    render={<Link href={href} prefetch={false} />}
                    closeOnClick
                    className="flex items-center gap-3 rounded-md px-2 py-2 text-sm hover:bg-(--surface-2) focus-visible:bg-(--surface-2) motion-safe:transition-colors"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-md border border-(--line) bg-(--surface) text-(--muted)">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span className="grid gap-0.5">
                      <span className="font-medium">{label}</span>
                      <span className="text-xs text-(--muted)">{description}</span>
                    </span>
                  </NavigationMenu.Link>
                </li>
              ))}
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Link
            render={<Link href={HEADER_COPY.about.href} prefetch={false} />}
            closeOnClick
            className={navLinkClass}
          >
            {HEADER_COPY.about.label}
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>

      <NavigationMenu.Portal container={navigation}>
        <NavigationMenu.Positioner align="start" sideOffset={6} className="z-10">
          <NavigationMenu.Popup className="rounded-(--radius-small) border border-(--line) bg-(--surface) text-(--text) shadow-(--soft-shadow)">
            <NavigationMenu.Viewport />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}
