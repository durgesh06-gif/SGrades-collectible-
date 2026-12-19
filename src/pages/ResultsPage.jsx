import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Art from "../components/Art.jsx";
import { SOLD } from "../data/soldLots.js";
import { money } from "../utils/format.js";

const AUCTIONS = [
  "Weekly Auction 193",
  "Weekly Auction 194",
  "Elite Auction #10",
  "Summer Comics Auction",
  "Summer Coin & Currency Auction",
];

const fmtEnd = (d) =>
  d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) +
  " · " +
  d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

const SORTS = {
  hi: ["Realized: High to Low", (a, b) => b.price - a.price],
  lo: ["Realized: Low to High", (a, b) => a.price - b.price],
  bids: ["Most Bids", (a, b) => b.bids - a.bids],
  recent: ["Recently Closed", (a, b) => b.end - a.end],
};
const NONE = { sel: [], offers: false, ymin: "", ymax: "", pmin: "", pmax: "" };

export default function ResultsPage() {
  const [f, setF] = useState(NONE);
  const [draft, setDraft] = useState({ ymin: "", ymax: "", pmin: "", pmax: "" });
  const [sold, setSold] = useState(true);
  const [sort, setSort] = useState("hi");
  const [per, setPer] = useState(6);
  const [page, setPage] = useState(1);
  const [view, setView] = useState("grid");
  const [tab, setTab] = useState("auction");
  const [q, setQ] = useState("");
  const [saved, setSaved] = useState({});
  const [hist, setHist] = useState({});
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [note, setNote] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selected]);

  const change = (patch) => { setF({ ...f, ...patch }); setPage(1); };
  const clear = () => { setF(NONE); setDraft({ ymin: "", ymax: "", pmin: "", pmax: "" }); setSold(true); setQ(""); setPage(1); };

  const list = SOLD.filter((a) =>
    (!f.sel.length || f.sel.includes(a.auction)) &&
    (!f.offers || a.offers) &&
    (!f.ymin || a.year >= +f.ymin) &&
    (!f.ymax || a.year <= +f.ymax) &&
    (!f.pmin || a.price >= +f.pmin) &&
    (!f.pmax || a.price <= +f.pmax) &&
    a.title.toLowerCase().includes(q.toLowerCase())
  ).sort(SORTS[sort][1]);

  const pages = Math.max(1, Math.ceil(list.length / per));
  const shown = list.slice((page - 1) * per, page * per);

  const chips = [];
  if (sold) chips.push(["Realized Sales", () => setSold(false)]);
  f.sel.forEach((i) => chips.push([AUCTIONS[i], () => change({ sel: f.sel.filter((x) => x !== i) })]));
  if (f.offers) chips.push(["Allows Offers", () => change({ offers: false })]);
  if (f.ymin || f.ymax) chips.push([`Year ${f.ymin || "any"}–${f.ymax || "any"}`, () => change({ ymin: "", ymax: "" })]);
  if (f.pmin || f.pmax) chips.push([`Price ${f.pmin || "any"}–${f.pmax || "any"}`, () => change({ pmin: "", pmax: "" })]);

  const range = (label, a, b) => (
    <div className="border-top py-3">
      <div className="kicker mb-2">{label}</div>
      {[[a, "Min"], [b, "Max"]].map(([k, p]) => (
        <input
          key={k}
          className="form-control form-control-sm mb-2 mono"
          type="number"
          placeholder={p}
          value={draft[k]}
          onChange={(e) => setDraft({ ...draft, [k]: e.target.value })}
        />
      ))}
      <button type="button" className="btn btn-link btn-sm p-0 mono" onClick={() => change({ [a]: draft[a], [b]: draft[b] })}>
        Apply range
      </button>
    </div>
  );

  return (
    <div className="container py-4 py-lg-5">
      <div className="d-flex flex-wrap justify-content-between align-items-baseline gap-2 mb-3 pb-2 border-bottom">
        <div>
          <div className="kicker">Price Archive</div>
          <h1 className="h2 m-0">Realized Auction Results</h1>
        </div>
        <div className="d-flex gap-2">
          <Link to="/browse" className="btn btn-sm btn-outline-dark">Active Lots</Link>
          <Link to="/calendar" className="btn btn-sm btn-outline-dark">Sale Schedule</Link>
        </div>
      </div>

      <div className="d-flex gap-2 mb-3">
        {[["auction", `Auction Sales (${list.length})`], ["private", "Private Treaty (0)"]].map(([k, l]) => (
          <button key={k} type="button" onClick={() => setTab(k)} className={`btn btn-sm ${tab === k ? "btn-dark" : "btn-outline-dark"}`}>
            {l}
          </button>
        ))}
        <button type="button" className="btn btn-sm btn-outline-dark ms-auto d-lg-none" onClick={() => setFiltersOpen(!filtersOpen)}>
          Filters
        </button>
      </div>

      <div className="row g-4">
        <aside className={`col-lg-3 ${filtersOpen ? "" : "d-none d-lg-block"}`}>
          <div className="p-3 border" style={{ background: "var(--paper-alt)" }}>
            <div className="kicker mb-2">Sale Catalog</div>
            {AUCTIONS.map((n, i) => (
              <div className="form-check mb-2" key={n}>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id={`a${i}`}
                  checked={f.sel.includes(i)}
                  onChange={() => change({ sel: f.sel.includes(i) ? f.sel.filter((x) => x !== i) : [...f.sel, i] })}
                />
                <label className="form-check-label small" htmlFor={`a${i}`}>{n}</label>
              </div>
            ))}
            <div className="form-check border-top pt-3 mt-3">
              <input className="form-check-input" type="checkbox" id="off" checked={f.offers} onChange={() => change({ offers: !f.offers })} />
              <label className="form-check-label small" htmlFor="off">Post-Sale Offers ({SOLD.filter((a) => a.offers).length})</label>
            </div>
            {range("Year", "ymin", "ymax")}
            {range("Realized Price", "pmin", "pmax")}
          </div>
        </aside>

        <div className="col-lg-9">
          {tab === "private" ? (
            <p className="text-muted">No private treaty records in this archive.</p>
          ) : (
            <>
              <div className="d-flex flex-wrap gap-2 align-items-center mb-2">
                <div className="btn-group btn-group-sm">
                  <button
                    type="button"
                    className={`btn ${view === "list" ? "btn-dark" : "btn-outline-dark"}`}
                    onClick={() => setView("list")}
                    aria-label="Ledger view"
                  >
                    Ledger
                  </button>
                  <button
                    type="button"
                    className={`btn ${view === "grid" ? "btn-dark" : "btn-outline-dark"}`}
                    onClick={() => setView("grid")}
                    aria-label="Plate view"
                  >
                    Plates
                  </button>
                </div>
                <input
                  className="form-control form-control-sm"
                  style={{ maxWidth: 230 }}
                  type="search"
                  placeholder="Search realized lots..."
                  value={q}
                  onChange={(e) => { setQ(e.target.value); setPage(1); }}
                />
                <select className="form-select form-select-sm ms-lg-auto" style={{ width: "auto" }} value={sort} onChange={(e) => setSort(e.target.value)}>
                  {Object.entries(SORTS).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}
                </select>
                <select className="form-select form-select-sm" style={{ width: "auto" }} value={per} onChange={(e) => { setPer(+e.target.value); setPage(1); }}>
                  {[6, 12, 24].map((n) => <option key={n} value={n}>{n} / page</option>)}
                </select>
              </div>

              <div className="d-flex flex-wrap gap-2 align-items-center mb-3 small">
                {chips.map(([l, rm]) => <button key={l} type="button" className="chip" onClick={rm}>{l} ×</button>)}
                <button type="button" className="btn btn-link btn-sm mono" onClick={clear}>Clear</button>
                <button type="button" className="btn btn-link btn-sm mono" onClick={() => setNote("Archive query saved.")}>Save Search</button>
                <span className="mono small text-muted">{note}</span>
              </div>

              {shown.length === 0 && <p className="text-muted">No archived results match your filters.</p>}
              <div className="row g-3 lot-grid">
                {shown.map((a) => (
                  <div key={a.id} className={view === "grid" ? "col-6 col-xl-4" : "col-12"}>
                    <div
                      className={`card lot h-100 ${view === "list" ? "flex-row" : ""}`}
                      style={{ cursor: "pointer" }}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelected(a)}
                      onKeyDown={(e) => { if (e.key === "Enter") setSelected(a); }}
                    >
                      <div className="ph ratio ratio-1x1" style={{ "--hue": a.hue, ...(view === "list" ? { width: 150, flex: "none" } : {}) }}>
                        <Art item={a} />
                        <span className="ended-tag">Realized</span>
                        <button
                          type="button"
                          className="save"
                          onClick={(e) => { e.stopPropagation(); setSaved({ ...saved, [a.id]: !saved[a.id] }); }}
                          aria-label="Bookmark result"
                        >
                          {saved[a.id] ? "★" : "☆"}
                        </button>
                      </div>
                      <div className="card-body p-3 d-flex flex-column">
                        <div className="lot-meta-line">
                          <span>LOT {String(a.lot).padStart(3, "0")}</span>
                          <span>{a.cat} · {a.year}</span>
                        </div>
                        <h6 className="lot-title mb-2">{a.title}</h6>
                        <div className="mt-auto pt-2 border-top">
                          <div className="d-flex justify-content-between align-items-baseline">
                            <span className="price">{money(a.price)}</span>
                            <span className="mono small text-muted">{a.bids} bids</span>
                          </div>
                          <div className="d-flex justify-content-between align-items-center mono small text-muted mt-1">
                            <span>{fmtEnd(a.end)}</span>
                            <button
                              type="button"
                              className="btn btn-link btn-sm p-0 mono"
                              onClick={(e) => { e.stopPropagation(); setHist({ ...hist, [a.id]: !hist[a.id] }); }}
                            >
                              {hist[a.id] ? "Hide log" : "Bid log"}
                            </button>
                          </div>
                          {hist[a.id] && (
                            <ul className="mono small list-unstyled mt-2 mb-0 pt-2 border-top">
                              {[1, 0.96, 0.92].map((m, idx) => (
                                <li key={m} className="d-flex justify-content-between">
                                  <span>Paddle {7 + idx}***</span>
                                  <span>{money(Math.round(a.price * m))}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
                <button type="button" className="btn btn-sm btn-outline-dark" disabled={page <= 1} onClick={() => setPage(page - 1)}>
                  ← Prev
                </button>
                <span className="mono small">Page {page} of {pages}</span>
                <button type="button" className="btn btn-sm btn-outline-dark" disabled={page >= pages} onClick={() => setPage(page + 1)}>
                  Next →
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {selected && (
        <>
          <div className="modal-backdrop fade show" onClick={() => setSelected(null)} />
          <div className="modal fade show d-block" role="dialog" aria-modal="true" onClick={() => setSelected(null)}>
            <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable" onClick={(e) => e.stopPropagation()}>
              <div className="modal-content">
                <div className="modal-header">
                  <div>
                    <div className="kicker">LOT {String(selected.lot).padStart(3, "0")} · ARCHIVE RECORD</div>
                    <h5 className="modal-title">{selected.title}</h5>
                  </div>
                  <button type="button" className="btn-close" aria-label="Close" onClick={() => setSelected(null)} />
                </div>
                <div className="modal-body">
                  <div className="row g-4">
                    <div className="col-md-5">
                      <div className="ph ratio ratio-1x1 border" style={{ "--hue": selected.hue }}>
                        <Art item={selected} />
                      </div>
                    </div>
                    <div className="col-md-7">
                      <div className="kicker">Hammer Price</div>
                      <div className="mono fs-2 fw-bold">{money(selected.price)}</div>
                      <div className="mono small text-muted mb-3">
                        Closed after {selected.bids} bids · {fmtEnd(selected.end)}
                      </div>
                      {selected.description && <p className="small">{selected.description}</p>}
                      <div className="kicker mb-2">Lot Specifications</div>
                      <table className="table table-sm mono small">
                        <tbody>
                          {Object.entries(selected.specs || { Department: selected.cat, Year: selected.year, Sale: AUCTIONS[selected.auction] }).map(([label, value]) => (
                            <tr key={label}>
                              <td className="text-muted">{label}</td>
                              <td className="text-end">{value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
