"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { openingHours } from "@/content";
import { cn } from "@/lib/cn";
import { getOpenStatus, type OpenStatus as Status } from "@/lib/open-status";

export function OpenStatus({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "hero";
}) {
  const t = useTranslations("common");
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus(new Date(), openingHours));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const label = status
    ? status.isOpen
      ? `${t("open")}${status.closesAt ? ` · ${status.closesAt}` : ""}`
      : t("closed")
    : "12:00–22:00";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs",
        variant === "hero"
          ? "border-white/30 bg-black/40 text-[#f6f2e7] backdrop-blur"
          : "border-line bg-surface text-ink",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-2 rounded-full",
          status?.isOpen ? "bg-done" : status ? "bg-muted" : "bg-warn",
        )}
      />
      {label}
    </span>
  );
}
