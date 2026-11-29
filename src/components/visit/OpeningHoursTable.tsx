import { openingHours } from "@/content/hours";
import { weekdays, type Locale } from "@/content/types";
import { cn } from "@/lib/cn";

import { visitCopy } from "./copy";

export function OpeningHoursTable({
  locale,
  caption,
  className,
}: {
  locale: Locale;
  caption: string;
  className?: string;
}) {
  const copy = visitCopy[locale];

  return (
    <div className={cn(className)}>
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">{caption}</caption>
        <tbody>
          {weekdays.map((day) => (
            <tr key={day} className="border-b border-line last:border-0">
              <th
                scope="row"
                className="py-2.5 pr-4 text-left font-normal text-muted"
              >
                {copy.weekdays[day]}
              </th>
              <td className="py-2.5 text-right font-medium tabular-nums text-ink">
                {openingHours.days[day]
                  .map((interval) => `${interval.open} – ${interval.close}`)
                  .join(", ")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-xs text-muted">{copy.hoursNote}</p>
    </div>
  );
}
