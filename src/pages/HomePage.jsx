import { Link } from "react-router-dom";
import PromoBanner from "../components/PromoBanner.jsx";
import LiveAuctionCard from "../components/LiveAuctionCard.jsx";
import LotRow from "../components/LotRow.jsx";
import Art from "../components/Art.jsx";
import Countdown from "../components/Countdown.jsx";
import useDemoClock from "../hooks/useDemoClock.js";
import { SCHEDULE } from "../data/schedule.js";
import { SOLD } from "../data/soldLots.js";
import { auctions } from "../data/auctions.js";
import { money } from "../utils/format.js";

export default function HomePage() {
  const now = useDemoClock();

  const live = SCHEDULE.filter((a) => a.o <= now && now < a.c).sort((a, b) => a.c - b.c);
  const closingSoon = [...auctions].sort((a, b) => a.hours - b.hours).slice(0, 5);

  const featured = [...auctions]
    .sort((a, b) => b.bids - a.bids)
    .slice(0, 8)
    .map((a) => ({
      key: a.id,
      lotNum: a.id,
      to: `/lot/${a.id}`,
      item: a,
      title: a.title,
      price: money(a.bid),
      sub: `${a.bids} bids`,
    }));

  const sales = [...SOLD]
    .sort((a, b) => b.price - a.price)
    .slice(0, 8)
    .map((a) => ({
      key: a.id,
      lotNum: a.lot,
      to: "/results",
      item: a,
      title: a.title,
      price: money(a.price),
      sub: `${a.bids} bids`,
      tag: "Realized",
    }));

  return (
    <>
      <PromoBanner />
      <div className="container py-4 py-lg-5">
        {/* Asymmetric Saleroom & Closing Ledger */}
        <div className="row g-4 g-lg-5">
          <div className="col-lg-7">
            <div className="section-head">
              <div>
                <h2 className="h4 m-0">Active Salerooms</h2>
                <div className="small text-muted">Currently open for live absentee and real-time bidding</div>
              </div>
              <Link to="/calendar" className="mono small text-decoration-none">Full Calendar →</Link>
            </div>
            <div className="agrid">
              {live.map((a) => (
                <LiveAuctionCard key={a.name} auction={a} now={now} />
              ))}
            </div>
          </div>

          <div className="col-lg-5">
            <div className="section-head">
              <div>
                <h2 className="h4 m-0">Closing Soon</h2>
                <div className="small text-muted">Next lots on the block</div>
              </div>
              <Link to="/browse" className="mono small text-decoration-none">All Lots →</Link>
            </div>
            <div className="border-top">
              {closingSoon.map((lot) => (
                <Link key={lot.id} to={`/lot/${lot.id}`} className="ledger-row px-2">
                  <div className="ledger-thumb">
                    <Art item={lot} />
                  </div>
                  <div className="min-w-0">
                    <div className="kicker">LOT {String(lot.id).padStart(3, "0")} · {lot.cat}</div>
                    <div className="text-truncate fw-medium" style={{ fontFamily: "var(--serif)", fontSize: "1rem" }}>
                      {lot.title}
                    </div>
                    <div className="mono small text-muted">{lot.bids} bids</div>
                  </div>
                  <div className="text-end">
                    <div className="price">{money(lot.bid)}</div>
                    <div className={lot.hours < 24 ? "closing" : "small text-muted"}>
                      <Countdown hours={lot.hours} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <LotRow
          title="Most Active Lots"
          subtitle="High collector interest across current sessions"
          linkTo="/browse"
          linkLabel="Browse catalog →"
          rows={featured}
          autoplay
        />

        <LotRow
          title="Notable Realized Prices"
          subtitle="Verified hammer results from recent closed sales"
          linkTo="/results"
          linkLabel="Price archive →"
          rows={sales}
        />
      </div>
    </>
  );
}
