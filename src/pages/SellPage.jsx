import { useState } from "react";
import { categories } from "../data/categories.js";

const steps = [
  ["Dossier Submission", "Provide catalog title, grading details, and clear uncropped photographs."],
  ["Specialist Review", "Our department verifies authenticity and advises on opening reserve."],
  ["Catalog & Sale", "Your lot enters the upcoming catalog and settles upon buyer payment."],
];
const empty = { title: "", category: "Trading Cards", grade: "", start: "", buyNow: "", days: "7", desc: "" };

export default function SellPage() {
  const [form, setForm] = useState(empty);
  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const addPhotos = (e) =>
    setPhotos([...photos, ...Array.from(e.target.files).map((f) => ({ name: f.name, url: URL.createObjectURL(f) }))].slice(0, 6));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.title.trim()) err.title = "Enter a catalog title.";
    if (!(Number(form.start) > 0)) err.start = "Enter an opening bid above 0.";
    if (form.buyNow && Number(form.buyNow) <= Number(form.start)) err.buyNow = "Buy-now price must exceed the opening bid.";
    if (photos.length === 0) err.photos = "Attach at least one photograph.";
    setErrors(err);
    if (Object.keys(err).length === 0) setSent(true);
  };

  if (sent) {
    return (
      <div className="container py-5" style={{ maxWidth: 560 }}>
        <div className="p-4 border" style={{ background: "var(--card)" }}>
          <div className="kicker mb-1">Consignment Logged</div>
          <h2 className="h4">Submission Received</h2>
          <p className="text-muted small">
            Our specialists will review <strong>{form.title}</strong> and respond with catalog placement details within two business days.
          </p>
          <button type="button" className="btn btn-dark" onClick={() => { setForm(empty); setPhotos([]); setSent(false); }}>
            Submit Another Lot
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4 py-lg-5" style={{ maxWidth: 920 }}>
      <div className="kicker mb-1">Consignor Services</div>
      <h1 className="h2 mb-2">Consign a Collectible</h1>
      <p className="text-muted mb-4">Submit an individual piece for specialist appraisal and upcoming auction placement.</p>

      <div className="row g-3 py-3 mb-4 border-top border-bottom">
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

      <form className="card" onSubmit={submit} noValidate>
        <div className="card-body p-4">
          <div className="kicker mb-3">01 · Item &amp; Department</div>
          <div className="row g-3 mb-4">
            <div className="col-12">
              <label className="form-label" htmlFor="t">Catalog Title</label>
              <input
                id="t"
                className={`form-control ${errors.title ? "is-invalid" : ""}`}
                value={form.title}
                onChange={set("title")}
                placeholder="e.g. 1986 Fleer Michael Jordan RC #57 BGS 9"
              />
              <div className="invalid-feedback">{errors.title}</div>
            </div>
            <div className="col-md-6">
              <label className="form-label" htmlFor="c">Department</label>
              <select id="c" className="form-select" value={form.category} onChange={set("category")}>
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label" htmlFor="g">Grade or Condition</label>
              <input id="g" className="form-control" value={form.grade} onChange={set("grade")} placeholder="PSA 9, CGC 8.5, Near Mint..." />
            </div>
          </div>

          <div className="kicker pt-3 border-top mb-3">02 · Valuation &amp; Session Terms</div>
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <label className="form-label" htmlFor="s">Opening Bid</label>
              <input
                id="s"
                type="number"
                min="1"
                className={`form-control mono ${errors.start ? "is-invalid" : ""}`}
                value={form.start}
                onChange={set("start")}
              />
              <div className="invalid-feedback">{errors.start}</div>
            </div>
            <div className="col-md-4">
              <label className="form-label" htmlFor="b">Buy-Now Price (Optional)</label>
              <input
                id="b"
                type="number"
                min="1"
                className={`form-control mono ${errors.buyNow ? "is-invalid" : ""}`}
                value={form.buyNow}
                onChange={set("buyNow")}
              />
              <div className="invalid-feedback">{errors.buyNow}</div>
            </div>
            <div className="col-md-4">
              <label className="form-label" htmlFor="d">Session Duration</label>
              <select id="d" className="form-select" value={form.days} onChange={set("days")}>
                {[3, 5, 7, 10].map((n) => <option key={n} value={n}>{n} days</option>)}
              </select>
            </div>
          </div>

          <div className="kicker pt-3 border-top mb-3">03 · Provenance &amp; Photography</div>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label" htmlFor="ds">Condition &amp; Provenance Notes</label>
              <textarea
                id="ds"
                rows="4"
                className="form-control"
                value={form.desc}
                onChange={set("desc")}
                placeholder="Certification serial number, acquisition history, notable flaws..."
              />
            </div>
            <div className="col-12">
              <label className="form-label" htmlFor="p">Photographs (Up to 6, uncropped)</label>
              <input
                id="p"
                type="file"
                accept="image/*"
                multiple
                className={`form-control ${errors.photos ? "is-invalid" : ""}`}
                onChange={addPhotos}
              />
              <div className="invalid-feedback">{errors.photos}</div>
              <div className="d-flex flex-wrap gap-2 mt-2">
                {photos.map((p) => <img key={p.url} src={p.url} alt={p.name} className="thumb" />)}
              </div>
            </div>
          </div>

          <button className="btn btn-gold px-4 mt-4" type="submit">Submit Dossier for Review</button>
        </div>
      </form>
    </div>
  );
}
