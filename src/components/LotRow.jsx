import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Art from "./Art.jsx";

export default function LotRow({ title, subtitle, linkTo, linkLabel, rows, autoplay }) {
  const track = useRef(null);
  const paused = useRef(false);

  const slide = (dir) => {
    const el = track.current;
    if (!el || !el.firstChild) return;
    const step = el.firstChild.getBoundingClientRect().width + 14;
    if (dir > 0 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && el.scrollLeft <= 4) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  useEffect(() => {
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => { if (!paused.current) slide(1); }, 4200);
    return () => clearInterval(t);
  }, [autoplay]);

  return (
    <section className="mt-5" onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)}>
      <div className="section-head">
        <div>
          <h2 className="h4 m-0">{title}</h2>
          {subtitle && <div className="small text-muted">{subtitle}</div>}
        </div>
        {linkTo && <Link to={linkTo} className="mono small text-decoration-none">{linkLabel || "View all →"}</Link>}
      </div>
      <div className="sl-wrap">
        <button type="button" className="sl-btn sl-prev" onClick={() => slide(-1)} aria-label="Previous lots">‹</button>
        <div className="slider" ref={track}>
          {rows.map((r) => (
            <Link key={r.key} to={r.to} className="slide text-reset text-decoration-none">
              <div className="ph ratio ratio-1x1" style={{ "--hue": r.item.hue }}>
                <Art item={r.item} />
                {r.tag && <span className="ended-tag">{r.tag}</span>}
              </div>
              <div className="p-3">
                <div className="lot-meta-line">
                  <span>LOT {String(r.lotNum ?? r.item.id).padStart(3, "0")}</span>
                  <span>{r.sub}</span>
                </div>
                <div className="lot-title mb-2">{r.title}</div>
                <div className="price pt-2 border-top">{r.price}</div>
              </div>
            </Link>
          ))}
        </div>
        <button type="button" className="sl-btn sl-next" onClick={() => slide(1)} aria-label="Next lots">›</button>
      </div>
    </section>
  );
}
