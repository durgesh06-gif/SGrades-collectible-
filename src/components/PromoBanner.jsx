import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Art from "./Art.jsx";
import { getLot } from "../data/auctions.js";
import { money } from "../utils/format.js";

const SESSIONS = [
  {
    code: "SESSION 01 · SPORTS MEMORABILIA",
    title: "Fall Game-Used & Championship Memorabilia",
    note: "Authenticated game-worn jerseys and signed provenance pieces. Bidding closes November 7 at 8:30 AM.",
    cat: "Sports Memorabilia",
    items: [6, 9],
  },
  {
    code: "SESSION 02 · GOLDEN & SILVER AGE COMICS",
    title: "Fall Comics & Key Issue Sale",
    note: "CGC-certified landmark issues led by Action Comics #1 and Amazing Fantasy #15. Closes November 2.",
    cat: "Comics",
    items: [4, 8],
  },
  {
    code: "SESSION 03 · BLUE-CHIP TRADING CARDS",
    title: "Elite Auction #11 — Premier Card Catalog",
    note: "High-grade rookies and vintage icons curated for serious registries. Opens November 3.",
    cat: "Trading Cards",
    items: [1, 2],
  },
];

export default function PromoBanner() {
  const [i, setI] = useState(0);
  const s = SESSIONS[i];

  useEffect(() => {
    const timer = setInterval(() => {
      setI((prev) => (prev + 1) % SESSIONS.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="catalog-feature py-4 py-lg-5">
      <div className="container">
        <div className="feature-meta-bar">
          <span className="kicker">{s.code}</span>
          <div className="feature-tabs" role="tablist" aria-label="Featured catalog sessions">
            {["01 · Memorabilia", "02 · Comics", "03 · Elite Cards"].map((label, idx) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={idx === i}
                className={`feature-tab ${idx === i ? "on" : ""}`}
                onClick={() => setI(idx)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="row g-4 align-items-center">
          <div className="col-lg-5">
            <h1 className="feature-headline">{s.title}</h1>
            <p className="text-muted mb-4" style={{ maxWidth: "46ch" }}>{s.note}</p>
            <div className="d-flex flex-wrap gap-2">
              <Link to="/browse" state={{ cat: s.cat }} className="btn btn-gold px-4">
                Enter Session Catalog
              </Link>
              <Link to="/calendar" className="btn btn-outline-dark">
                Sale Schedule
              </Link>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="row g-3">
              {s.items.map((id) => {
                const lot = getLot(id);
                if (!lot) return null;
                return (
                  <div className="col-6" key={id}>
                    <Link to={`/lot/${lot.id}`} className="feature-plate h-100">
                      <div className="lot-meta-line">
                        <span>LOT {String(lot.id).padStart(3, "0")}</span>
                        <span>{lot.bids} BIDS</span>
                      </div>
                      <div className="feature-plate-img mb-2">
                        <Art item={lot} />
                      </div>
                      <div className="lot-title mb-1">{lot.title}</div>
                      <div className="d-flex justify-content-between align-items-baseline pt-1 border-top">
                        <span className="kicker">Current Bid</span>
                        <span className="price">{money(lot.bid)}</span>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
