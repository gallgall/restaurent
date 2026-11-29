"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/content/site";
import type { Locale } from "@/content/types";

import { getOsmEmbedUrl, getOsmLinkUrl } from "./contact";
import { visitCopy } from "./copy";

export function MapCard({
  locale,
  loadLabel,
  noteLabel,
}: {
  locale: Locale;
  loadLabel: string;
  noteLabel: string;
}) {
  const copy = visitCopy[locale];
  const [loaded, setLoaded] = useState(false);
  const osmUrl = getOsmLinkUrl();

  return (
    <div className="map-pattern overflow-hidden rounded-[16px] border border-line bg-surface">
      {loaded ? (
        <div>
          <iframe
            title={copy.mapIframeTitle}
            src={getOsmEmbedUrl()}
            className="h-[420px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <div className="border-t border-line px-4 py-3 text-xs">
            <a
              href={osmUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-accent underline underline-offset-2"
            >
              {copy.mapOpen}
            </a>
          </div>
        </div>
      ) : (
        <div className="flex min-h-[420px] flex-col items-center justify-center gap-3 p-6 text-center">
          <span
            aria-hidden="true"
            className="grid size-14 place-items-center rounded-full border border-line bg-bg text-accent"
          >
            <MapPin size={24} />
          </span>
          <h3 className="font-display text-xl font-semibold tracking-[-0.03em]">
            {siteConfig.address.street}
          </h3>
          <p className="max-w-xs text-sm text-muted">{noteLabel}</p>
          <p className="max-w-xs text-xs text-muted">{copy.mapPrivacy}</p>
          <Button size="sm" className="mt-2" onClick={() => setLoaded(true)}>
            {loadLabel}
          </Button>
          <a
            href={osmUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-muted underline underline-offset-2 transition-colors hover:text-ink"
          >
            {copy.mapOpen}
          </a>
        </div>
      )}
    </div>
  );
}
