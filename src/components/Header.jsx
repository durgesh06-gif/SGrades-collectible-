import { useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import ThemeSwitcher from "./ThemeSwitcher.jsx";

const AUCTION_MENU = [
  ["Weekly Auctions", "All"],
  ["Elite Auctions", "All"],
  ["Fall Trading Card Auction", "Trading Cards"],
  ["Fall Comics Auction", "Comics"],
  ["Fall Sports Memorabilia Auction", "Sports Memorabilia"],
];

export default function Header({ query, setQuery }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user, logout } = useAuth();

  // On phones/tablets the menu stays open after a tap. Close it when the page changes.
  useEffect(() => {
    document.getElementById("nav")?.classList.remove("show");
    const toggler = document.querySelector('[data-bs-target="#nav"]');
    toggler?.classList.add("collapsed");
    toggler?.setAttribute("aria-expanded", "false");
  }, [pathname]);

  return (
    <header className="sticky-top">
      <div className="dispatch-bar py-1">
        <div className="container d-flex justify-content-between align-items-center">
          <span>Winter Elite Catalog — Consignments Now Open</span>
          <span className="d-none d-sm-inline">Authenticated &amp; Graded Exchange</span>
        </div>
      </div>
      <nav className="navbar navbar-expand-lg masthead py-2">
        <div className="container">
          <Link className="navbar-brand brand me-4" to="/">
            Collecta <span className="brand-sub d-none d-xl-inline">Est. Auction House</span>
          </Link>
          {/* Log in / Register / theme: kept outside the collapsible menu so they are always visible */}
          <div className="header-actions d-flex align-items-center gap-2">
            {user ? (
              <>
                <span className="mono small text-muted header-user d-none d-md-inline">{user.name}</span>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-dark"
                  onClick={() => { logout(); navigate("/"); }}
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-sm btn-outline-dark" to="/login" state={{ mode: "login" }}>Log in</Link>
                <Link className="btn btn-sm btn-gold" to="/login" state={{ mode: "register" }}>Register</Link>
              </>
            )}
            <ThemeSwitcher />
          </div>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#nav"
            aria-controls="nav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="small mono">Menu</span>
          </button>
          <div className="collapse navbar-collapse" id="nav">
            <ul className="navbar-nav me-auto align-items-lg-center">
              <li className="nav-item dropdown">
                <button className="nav-link dropdown-toggle auc-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                  Auctions
                </button>
                <ul className="dropdown-menu auc-menu">
                  <li><Link className="dropdown-item fw-semibold" to="/browse" state={{ cat: "All" }}>Browse All Active Lots</Link></li>
                  {AUCTION_MENU.map(([label, cat]) => (
                    <li key={label}>
                      <Link className="dropdown-item" to="/browse" state={{ cat }}>
                        {label}<span className="live">Live</span>
                      </Link>
                    </li>
                  ))}
                  <li><hr className="dropdown-divider" /></li>
                  <li className="auc-label">Catalog &amp; Reference</li>
                  <li><Link className="dropdown-item" to="/about">How Bidding Works</Link></li>
                  <li><Link className="dropdown-item" to="/graded">Grading Standards</Link></li>
                </ul>
              </li>
              <li className="nav-item"><NavLink className="nav-link" to="/browse">Browse</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/graded">Graded</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/calendar">Calendar</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/results">Results</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/sell">Consign</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/about">About</NavLink></li>
            </ul>

            <form className="d-flex me-lg-3 my-2 my-lg-0" onSubmit={(e) => e.preventDefault()}>
              <input
                className="form-control form-control-sm masthead-search"
                type="search"
                placeholder="Search lot, player, grade..."
                value={query}
                onChange={(e) => { setQuery(e.target.value); navigate("/browse"); }}
              />
            </form>

          </div>
        </div>
      </nav>
    </header>
  );
}
