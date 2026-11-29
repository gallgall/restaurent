import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";

import { buttonClass } from "@/components/ui/Button";
import { siteConfig } from "@/content";
import { Link } from "@/i18n/navigation";
import { toTelHref } from "@/lib/phone";

/** Sticky call/reserve actions on phones, mirroring the prototype. */
export function MobileBar() {
  const t = useTranslations("nav");
  const common = useTranslations("common");
  const phone = siteConfig.phones[0];

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-surface/95 px-3 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <a
        href={toTelHref(phone)}
        aria-label={`${common("call")}: ${phone}`}
        className={buttonClass({
          variant: "outline",
          size: "sm",
          className: "h-11 w-full",
        })}
      >
        <Phone size={15} aria-hidden="true" />
        {phone}
      </a>
      <Link
        href={{ pathname: "/besuch", hash: "reservieren" }}
        className={buttonClass({ size: "sm", className: "h-11 w-full" })}
      >
        {t("reserve")}
      </Link>
    </div>
  );
}
