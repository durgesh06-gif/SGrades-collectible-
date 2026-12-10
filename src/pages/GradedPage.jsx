import { useState } from "react";
import { Link } from "react-router-dom";
import Art from "../components/Art.jsx";
import { auctions } from "../data/auctions.js";
import { money } from "../utils/format.js";

const parseGrade = (t) => {
  const m = t.match(/(PSA|BGS|CGC) ([\d.]+)/);
  return m && { co: m[1], n: Number(m[2]) };
};

export default function GradedPage() {
  const [co, setCo] = useState("All");
  const list = auctions
    .filter((a) => { const g = parseGrade(a.title); return g && (co === "All" || g.co === co); })
    .sort((a, b) => parseGrade(b.title).n - parseGrade(a.title).n);

  const steps = [
    ["Authentication", "Specialists verify paper stock, printing characteristics, and provenance."],
    ["Numerical Grading", "Surface, centering, corners, and edges are scored on a 10-point scale."],
    ["Tamper-Evident Holder", "Encapsulated in an archival sonic-welded slab with a serial barcode."],
  ];

  return (
    <section className="container py-4 py-lg-5" id="graded">
      <div className="kicker mb-1">Certification &amp; Standards</div>
      <h1 className="h2 mb-2">Professionally Graded Lots</h1>
      <p className="text-muted" style={{ maxWidth: 640 }}>
        Independent third-party grading services authenticate each specimen, assign a numerical condition grade, and seal it in a protective holder.
      </p>

      <div className="gs">
        {[...Array(10)].map((_, i) => (
          <span key={i} style={{ background: `hsl(${28 + i * 9} 36% ${32 + i * 2}%)` }}>{i + 1}</span>
        ))}
      </div>
      <div className="d-flex justify-content-between mono small text-muted mt-1 mb-4">
        <span>1 · Poor</span>
        <span>5 · Excellent</span>
        <span>7 · Near Mint</span>
        <span>9 · Mint</span>
        <span>10 · Gem Mint</span>
      </div>

      <div className="row g-3 py-3 my-3 border-top border-bottom">
        {steps.map(([t, d], i) => (
          <div className="col-md-4" key={t}>
            <div className="d-flex gap-3">
              <span className="step-num">0{i + 1}</span>
              <div>
                <div className="fw-semibold">{t}</div>
                <div className="small text-muted">{d}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div className="d-flex gap-2">
          {["All", "PSA", "BGS", "CGC"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCo(c)}
              className={`btn btn-sm ${co === c ? "btn-dark" : "btn-outline-dark"}`}
            >
              {c === "All" ? "All Graders" : c}
            </button>
          ))}
        </div>
        <span className="mono small text-muted">{list.length} certified lots</span>
      </div>

      <div className="row g-3">
        {list.length === 0 && <p className="text-muted">No graded lots from this company in the current sale.</p>}
        {list.map((a) => {
          const g = parseGrade(a.title);
          return (
            <div className="col-6 col-md-4 col-xl-3" key={a.id}>
              <Link to={`/lot/${a.id}`} className="card lot h-100 text-reset text-decoration-none">
                <div className="ph ratio ratio-1x1" style={{ "--hue": a.hue }}>
                  <Art item={a} />
                  <span className="gb">{g.co} {g.n}</span>
                </div>
                <div className="card-body p-3">
                  <div className="lot-meta-line">
                    <span>LOT {String(a.id).padStart(3, "0")}</span>
                    <span>{a.cat}</span>
                  </div>
                  <h6 className="lot-title mb-2">{a.title}</h6>
                  <div className="price pt-2 border-top">{money(a.bid)}</div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
      <p className="small text-muted mt-4">
        PSA, BGS, and CGC are independent authentication companies and are not affiliated with this demo catalog.
      </p>
    </section>
  );
}
