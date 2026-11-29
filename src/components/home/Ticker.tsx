import { Fragment } from "react";

/** Decorative marquee between the hero/page head and the content. */
export function Ticker({ items }: { items: readonly string[] }) {
  return (
    <div aria-hidden="true" className="overflow-hidden py-1">
      <div className="ticker">
        <div className="ticker-track">
          {[0, 1].map((group) => (
            <div className="ticker-group" key={group}>
              {items.map((item, index) => (
                <Fragment key={`${group}-${index}`}>
                  <span>{item}</span>
                  <span className="tick-star">✦</span>
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
