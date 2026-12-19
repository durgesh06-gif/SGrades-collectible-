import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Art from "../components/Art.jsx";
import Countdown from "../components/Countdown.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { auctions } from "../data/auctions.js";
import { money } from "../utils/format.js";

export default function LotDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const item = auctions.find((a) => a.id === Number(id));
  const [bid, setBid] = useState(item?.bid || 0);
  const [bids, setBids] = useState(item?.bids || 0);
  const [current, setCurrent] = useState(item?.bid || 0);
  const [msg, setMsg] = useState({ type: "", text: "" });

  if (!item) {
    return (
      <div className="container py-5">
        <p>Lot not found in the active catalog.</p>
        <Link to="/browse" className="mono small">← Return to catalog</Link>
      </div>
    );
  }

  const inc = current >= 50000 ? 1000 : current >= 10000 ? 500 : 100;
  const min = current + inc;
  const grade = (item.title.match(/(PSA|BGS|CGC) [\d.]+/) || ["Authenticated"])[0];

  const place = () => {
    if (!user) return setMsg({ type: "warning", text: "Sign in to place a bid on this lot." });
    const v = Number(bid);
    if (!(v >= min)) return setMsg({ type: "danger", text: `Minimum valid bid is ${money(min)}.` });
    setCurrent(v);
    setBids(bids + 1);
    setBid(v + inc);
    setMsg({ type: "success", text: `Bid recorded at ${money(v)}. You hold the high bid.` });
  };

  return (
    <div className="container py-4 py-lg-5">
      <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
        <Link to="/browse" className="mono small text-decoration-none">← Back to Catalog</Link>
        <span className="kicker">LOT {String(item.id).padStart(3, "0")} · {item.cat}</span>
      </div>

      <div className="row g-4 g-lg-5">
        <div className="col-md-6">
          <div className="ph ratio ratio-1x1 border" style={{ "--hue": item.hue }}>
            <Art item={item} />
          </div>
          <div className="mono small text-muted mt-2">
            Plate shown uncropped in archival mount. Certification verified prior to cataloging.
          </div>
        </div>

        <div className="col-md-6">
          <div className="kicker mb-1">{item.cat} · {item.year}</div>
          <h1 className="h2 mb-3">{item.title}</h1>

          <div className="p-3 mb-4 border" style={{ background: "var(--card)" }}>
            <div className="d-flex flex-wrap gap-2 justify-content-between align-items-baseline pb-3 mb-3 border-bottom">
              <div>
                <div className="kicker">Current Bid</div>
                <div className="mono fs-2 fw-bold">{money(current)}</div>
              </div>
              <div className="text-end">
                <div className="kicker">Time Remaining</div>
                <div className={item.hours < 24 ? "closing fs-6" : "mono fs-6"}>
                  <Countdown hours={item.hours} />
                </div>
                <div className="mono small text-muted">{bids} bids recorded</div>
              </div>
            </div>

            <label className="form-label mono small" htmlFor="bid">
              Enter Bid (Minimum {money(min)}, increment {money(inc)})
            </label>
            <div className="input-group">
              <input
                id="bid"
                type="number"
                className="form-control mono"
                value={bid}
                onChange={(e) => setBid(e.target.value)}
              />
              {user ? (
                <button type="button" className="btn btn-gold px-4" onClick={place}>Place Bid</button>
              ) : (
                <Link
                  to="/login"
                  state={{ from: `/lot/${item.id}`, reason: "Sign in to place a bid." }}
                  className="btn btn-gold px-4"
                >
                  Log in to Bid
                </Link>
              )}
            </div>
            {msg.text && <div className={`alert alert-${msg.type} py-2 mt-2 mb-0 small`}>{msg.text}</div>}
          </div>

          <div className="kicker mb-2">Catalog Specifications</div>
          <table className="table table-sm mono small">
            <tbody>
              <tr><td className="text-muted">Lot Number</td><td className="text-end">{String(item.id).padStart(3, "0")}</td></tr>
              <tr><td className="text-muted">Department</td><td className="text-end">{item.cat}</td></tr>
              <tr><td className="text-muted">Year</td><td className="text-end">{item.year}</td></tr>
              <tr><td className="text-muted">Certification / Grade</td><td className="text-end">{grade}</td></tr>
              <tr><td className="text-muted">Bid Increment</td><td className="text-end">{money(inc)}</td></tr>
            </tbody>
          </table>
          <p className="text-muted small mt-3 mb-0">
            Condition report and high-resolution certification imagery are verified against third-party registry records.
          </p>
        </div>
      </div>
    </div>
  );
}
