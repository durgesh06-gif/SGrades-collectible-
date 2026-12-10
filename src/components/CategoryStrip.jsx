import { categories } from "../data/categories.js";
import { auctions } from "../data/auctions.js";

export default function CategoryStrip({ active, setActive }) {
  const countFor = (cat) =>
    cat === "All"
      ? auctions.length
      : auctions.filter((a) => a.cat.toLowerCase() === cat.toLowerCase()).length;

  return (
    <div className="container py-3 overflow-auto">
      <div className="cat-bar">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            className={`cat-tab ${active === c ? "on" : ""}`}
          >
            <span>{c}</span>
            <span className="cat-count">{countFor(c)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
