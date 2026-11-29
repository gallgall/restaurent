import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export function Section({
  children,
  className,
  id,
  ariaLabelledby,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  ariaLabelledby?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={cn("py-16 sm:py-20", className)}
    >
      {children}
    </section>
  );
}
