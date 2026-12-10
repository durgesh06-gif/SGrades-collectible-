import { Link } from "react-router-dom";
import CountdownDigits from "./CountdownDigits.jsx";

export default function LiveAuctionCard({ auction, now }) {
  const closes = auction.c.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  return (
    <Link to="/browse" state={{ cat: auction.cat }} className="acard text-decoration-none" style={{ "--hue": auction.hue }}>
      <div>
        <div className="acard-head mb-2">
          <span className="acard-type">{auction.type} Sale</span>
          <span className="tag">Live</span>
        </div>
        <h3>{auction.name}</h3>
      </div>
      <div>
        <CountdownDigits to={auction.c} now={now} />
        <div className="mono small text-muted mt-2">Closes {closes} · 8:30 AM</div>
      </div>
    </Link>
  );
}
