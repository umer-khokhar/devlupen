import { Info } from "lucide-react";
import { Callout as FumadocsCallout } from "fumadocs-ui/components/callout";
import type { ReactNode } from "react";

export function Callout({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <FumadocsCallout
      title={title}
      icon={<Info aria-hidden="true" className="size-5 shrink-0 text-info-foreground" />}
      className="rounded-lg border-0 border-l-2 border-info bg-info-muted p-4 text-text-primary [&>div[role=none]]:hidden"
    >
      {children}
    </FumadocsCallout>
  );
}
