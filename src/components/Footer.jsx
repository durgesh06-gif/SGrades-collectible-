import { useState } from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ ok: false, text: "" });

  const subscribe = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setStatus({ ok: false, text: "Enter a valid email address." });
    setStatus({ ok: true, text: "Subscribed to catalog dispatches." });
    setEmail("");
  };

  const cols = [
    ["Catalog", [["Active Lots", "/browse"], ["Graded Index", "/graded"], ["Sale Calendar", "/calendar"], ["Price Archive", "/results"]]],
    ["Consign", [["Submit an Item", "/sell"], ["How Bidding Works", "/about"], ["Bidder Login", "/login"]]],
    ["House", [["About Collecta", "/about"], ["Grading Standards", "/graded"]]],
  ];

  return (
    <footer className="site-footer mt-5 pt-5 pb-4">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-5">
            <div className="brand mb-2">Collecta</div>
            <p className="small" style={{ maxWidth: "40ch" }}>
              Curated auctions and realized price records for authenticated trading cards, comics, memorabilia, and coinage.
            </p>
            <form className="d-flex gap-2" style={{ maxWidth: 380 }} onSubmit={subscribe} noValidate>
              <input
                type="email"
                className="form-control form-control-sm"
                placeholder="Email for catalog alerts"
                aria-label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="btn btn-sm btn-gold px-3" type="submit">Subscribe</button>
            </form>
            <div className={`mono small mt-1 ${status.ok ? "text-success" : "text-danger"}`} aria-live="polite">
              {status.text}
            </div>
          </div>

          {cols.map(([h, links]) => (
            <div className="col-6 col-lg-2 offset-lg-0" key={h}>
              <div className="kicker mb-2">{h}</div>
              <ul className="list-unstyled small">
                {links.map(([label, to]) => (
                  <li key={label} className="mb-1"><Link to={to}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="d-flex flex-wrap justify-content-between gap-2 border-top mt-4 pt-3 mono small">
          <span>© {new Date().getFullYear()} Collecta · Demonstration catalog, not affiliated with any auction house.</span>
          <span>
            <a href="#top" className="me-3">Terms</a>
            <a href="#top">Privacy</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
