import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type NoticeTone = "warning" | "info";

const tones: Record<NoticeTone, string> = {
  warning: "border-coral/60",
  info: "border-line",
};

export function NoticeCard({
  title,
  children,
  tone = "warning",
  className,
}: {
  title: string;
  children: ReactNode;
  tone?: NoticeTone;
  className?: string;
}) {
  return (
    <div
      role="note"
      className={cn(
        "rounded-2xl border bg-surface p-5 sm:p-6",
        tones[tone],
        className,
      )}
    >
      <h2 className="font-display text-base font-bold tracking-[0.02em] text-coral">
        {title}
      </h2>
      <div className="mt-2 text-sm leading-7 text-muted">{children}</div>
    </div>
  );
}
