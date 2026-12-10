import { Link } from "react-router-dom";

const STEPS = [
  ["Examine the Catalog", "Filter by department, grading service, or realized price history. Save lots to monitor bidding activity."],
  ["Register & Bid", "Create a bidder account, enter a bid at or above the next increment, and follow real-time updates."],
  ["Monitor Closing", "Every lot displays an exact countdown. Lots entering their final 24 hours are flagged in oxblood."],
  ["Verified Settlement", "Closed lots move directly into the Results archive with their final hammer price and bid log."],
];

const DIFFERENT = [
  ["Certification Up Front", "PSA, BGS, and CGC grades are indexed directly in lot titles and filterable across the catalog."],
  ["Transparent Price Archive", "The Results ledger records final hammer prices and bid counts so collectors can benchmark value."],
  ["Unified Sale Calendar", "Weekly, Thematic, and Elite sessions are published together with consignment cutoffs."],
  ["Uncropped Specimen Plates", "Every photograph is presented complete inside a neutral archival mount so margins and edges remain visible."],
];

const FAQ = [
  ["Do I need an account to browse?", "No. The active catalog, grading guides, and realized price archive are open to all visitors. Registration is required to bid or consign."],
  ["What do PSA, BGS, and CGC mean?", "They are independent third-party authentication and grading firms that score condition on a numerical scale and encapsulate items in tamper-evident holders."],
  ["How do I consign an item?", "Open the Consign page to submit title, department, condition notes, reserve expectations, and up to six uncropped photographs."],
  ["Is Collecta a live commercial auction house?", "Collecta is an independent demonstration project. Lots, bids, and realized sales represent sample catalog data."],
];

export default function AboutPage() {
  return (
    <div className="container py-4 py-lg-5">
      <div className="row g-4 g-lg-5 align-items-center">
        <div className="col-lg-5">
          <div className="kicker mb-2">House Overview</div>
          <h1 className="about-title">About Collecta</h1>
          <p className="lead text-muted">
            Collecta is an archival auction platform built for collectors of graded trading cards, golden-age comics, game-worn memorabilia, coinage, and vintage toys.
          </p>
          <div className="d-flex flex-wrap gap-2 mt-4">
            <Link to="/browse" className="btn btn-gold px-4">Browse Active Lots</Link>
            <Link to="/sell" className="btn btn-outline-dark">Consign an Item</Link>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="video-frame">
            <video controls preload="metadata" playsInline poster="/videos/about-poster.jpg">
              <source src="/videos/about.mp4" type="video/mp4" />
              Your browser cannot play this video. Refer to the guide below.
            </video>
          </div>
          <details className="small mt-2">
            <summary className="mono text-muted">Read video transcript</summary>
            <p className="text-muted mt-2 mb-0">
              How an auction works on Collecta: locate a lot by department or grade, submit a bid above the minimum increment,
              follow the live countdown during the final 24 hours, and review verified hammer results in the archive once closed.
            </p>
          </details>
        </div>
      </div>

      <section className="mt-5 pt-lg-3">
        <div className="section-head">
          <h2 className="h3 m-0">How Bidding Works</h2>
        </div>
        {STEPS.map(([title, text], i) => (
          <div className="d-flex gap-4 py-3 border-bottom" key={title}>
            <span className="step-num">0{i + 1}</span>
            <div>
              <h3 className="h5 mb-1">{title}</h3>
              <p className="mb-0 text-muted about-copy">{text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-5">
        <div className="section-head">
          <h2 className="h3 m-0">Catalog Standards</h2>
        </div>
        {DIFFERENT.map(([title, text]) => (
          <div className="def-row" key={title}>
            <h3 className="h5 mb-0">{title}</h3>
            <p className="mb-0 text-muted about-copy">{text}</p>
          </div>
        ))}
      </section>

      <section className="mt-5">
        <div className="section-head">
          <h2 className="h3 m-0">Frequently Asked Questions</h2>
        </div>
        {FAQ.map(([q, a]) => (
          <details className="faq" key={q}>
            <summary>{q}</summary>
            <p className="text-muted about-copy mb-0">{a}</p>
          </details>
        ))}
      </section>

      <section className="about-cta mt-5">
        <div className="kicker mb-1">Saleroom Access</div>
        <h2 className="h3 mb-2">Examine Current Offerings</h2>
        <p className="text-muted mb-3">Review lots currently on the block or inspect upcoming sale dates.</p>
        <div className="d-flex flex-wrap gap-2">
          <Link to="/browse" className="btn btn-gold px-4">Browse Active Lots</Link>
          <Link to="/calendar" className="btn btn-outline-dark">Sale Calendar</Link>
        </div>
      </section>
    </div>
  );
}
