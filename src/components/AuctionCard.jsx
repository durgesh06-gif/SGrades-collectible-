import { useState } from "react";
import { Link } from "react-router-dom";
import Art from "./Art.jsx";
import Countdown from "./Countdown.jsx";
import { money } from "../utils/format.js";

export default function AuctionCard({ item }) {
  const [saved, setSaved] = useState(false);

  return (
    <div className="col-6 col-md-4 col-xl-3">
      <div className="card lot h-100">
        <Link to={`/lot/${item.id}`} className="ph ratio ratio-1x1 d-block" style={{ "--hue": item.hue }}>
          <Art item={item} />
          <button
            type="button"
            className="save"
            onClick={(e) => { e.preventDefault(); setSaved(!saved); }}
            aria-label="Watch lot"
            title={saved ? "Watching" : "Watch lot"}
          >
            {saved ? "★" : "☆"}
          </button>
        </Link>
        <div className="card-body d-flex flex-column p-3">
          <div className="lot-meta-line">
            <span>LOT {String(item.id).padStart(3, "0")}</span>
            <span>{item.cat}</span>
          </div>
          <h6 className="card-title lot-title mb-2">
            <Link to={`/lot/${item.id}`} className="text-reset text-decoration-none">{item.title}</Link>
          </h6>
          <div className="mt-auto pt-2 border-top">
            <div className="d-flex justify-content-between align-items-baseline">
              <span className="price">{money(item.bid)}</span>
              <span className={item.hours < 24 ? "closing" : "text-muted"}>
                <Countdown hours={item.hours} />
              </span>
            </div>
            <div className="d-flex justify-content-between align-items-center mt-2">
              <span className="mono small text-muted">{item.bids} bids</span>
              <Link to={`/lot/${item.id}`} className="btn btn-outline-dark btn-sm py-1 px-2">
                Bid →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
