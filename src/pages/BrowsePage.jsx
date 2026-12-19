import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import AuctionCard from "../components/AuctionCard.jsx";
import CategoryStrip from "../components/CategoryStrip.jsx";
import { auctions } from "../data/auctions.js";

export default function BrowsePage({ query, setQuery }) {
  const location = useLocation();
  const [active, setActive] = useState(location.state?.cat || "All");
  useEffect(() => { if (location.state?.cat) setActive(location.state.cat); }, [location.state]);
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [sort, setSort] = useState("end");

  const q = query.trim().toLowerCase();
  const list = auctions
    .filter((a) =>
      (active === "All" || a.cat.toLowerCase() === active.toLowerCase()) &&
      a.title.toLowerCase().includes(q) &&
      a.bid >= (Number(min) || 0) &&
      a.bid <= (Number(max) || Infinity)
    )
    .sort((a, b) => ({ lo: a.bid - b.bid, hi: b.bid - a.bid, bids: b.bids - a.bids, end: a.hours - b.hours })[sort]);

  const clear = () => { setQuery(""); setMin(""); setMax(""); setSort("end"); setActive("All"); };

  return (
    <main id="auctions">
      <div className="container pt-4 pb-2">
        <div className="d-flex flex-wrap justify-content-between align-items-baseline gap-2 mb-3">
          <div>
            <div className="kicker">Active Catalog</div>
            <h1 className="h2 m-0">Live Auction Lots</h1>
          </div>
          <Link to="/" className="mono small text-decoration-none">← Saleroom Overview</Link>
        </div>

        <div className="row g-2">
          <div className="col-12 col-md-4">
            <input
              className="form-control"
              type="search"
              placeholder="Filter by title, grade, year..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="col-6 col-md-2">
            <input className="form-control" type="number" min="0" placeholder="Min bid" value={min} onChange={(e) => setMin(e.target.value)} />
          </div>
          <div className="col-6 col-md-2">
            <input className="form-control" type="number" min="0" placeholder="Max bid" value={max} onChange={(e) => setMax(e.target.value)} />
          </div>
          <div className="col-8 col-md-3">
            <select className="form-select" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="end">Closing soonest</option>
              <option value="lo">Current bid: low to high</option>
              <option value="hi">Current bid: high to low</option>
              <option value="bids">Most bids</option>
            </select>
          </div>
          <div className="col-4 col-md-1">
            <button type="button" className="btn btn-outline-dark w-100" onClick={clear}>Reset</button>
          </div>
        </div>
      </div>

      <CategoryStrip active={active} setActive={setActive} />

      <div className="container pb-4">
        <div className="mono small text-muted mb-3">Showing {list.length} of {auctions.length} cataloged lots</div>
        {list.length === 0 && (
          <div className="alert alert-light">No lots match these criteria. Adjust your filters or reset the catalog view.</div>
        )}
        <div className="row g-3 lot-grid">
          {list.map((a) => <AuctionCard key={a.id} item={a} />)}
        </div>
      </div>
    </main>
  );
}
