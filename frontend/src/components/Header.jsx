// src/components/Header.jsx
import { useState, useEffect, useRef } from "react";
import "../styles/header.css";

function formatToday() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}.${m}.${day}`;
}

export default function Header() {
  const today = formatToday();

  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [links, setLinks] = useState([]); // last fetched links we show under “Top sources”
  const [showPanel, setShowPanel] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // NEW: simple upgrade modal state
  const [showUpgrade, setShowUpgrade] = useState(false);

  const debounceRef = useRef(null);

  // Close modal with ESC
  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && setShowUpgrade(false);
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  // --- Suggest while typing ---------------------------------------------------
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    const q = query.trim();
    if (!q) {
      setSuggestions([]);
      setShowPanel(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `http://127.0.0.1:8010/route/search_suggest?q=${encodeURIComponent(q)}`
        );
        const data = await res.json();
        setSuggestions(Array.isArray(data?.suggestions) ? data.suggestions : []);
        setShowPanel(true);
      } catch {
        setSuggestions([]);
      }
    }, 250);

    return () => clearTimeout(debounceRef.current);
  }, [query]);

  // --- Fetch links for a query ------------------------------------------------
  async function fetchLinks(q) {
    setLoading(true);
    setError("");
    try {
      const r = await fetch("http://127.0.0.1:8010/route/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, mode: "links" }),
      });
      if (!r.ok) throw new Error("Failed to fetch links");
      const data = await r.json();
      const items = Array.isArray(data?.items) ? data.items : [];
      setLinks(items);
      setShowPanel(true);
      return items;
    } catch (err) {
      setError(err.message || "Something went wrong");
      setLinks([]);
      setShowPanel(true);
      return [];
    } finally {
      setLoading(false);
    }
  }

  // --- Open first link for a query (helper) ----------------------------------
  async function openFirstLinkForQuery(q) {
    const items = await fetchLinks(q);
    if (items.length > 0 && items[0].url) {
      window.open(items[0].url, "_blank");
    } else {
      setError("No sources found for that query.");
    }
  }

  // --- Enter key behavior -----------------------------------------------------
  async function handleKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      const q = query.trim();
      if (!q) return;

      // If we already have link results, open the first one immediately.
      if (links.length > 0 && links[0]?.url) {
        window.open(links[0].url, "_blank");
      } else {
        await openFirstLinkForQuery(q);
      }
    }
  }

  // --- Click a suggestion = fetch & open first link ---------------------------
  async function onPickSuggestion(s) {
    setQuery(s); // put phrase in the box so user sees it
    setSuggestions([]); // collapse suggestion list
    setShowPanel(true); // keep panel for feedback/errors
    await openFirstLinkForQuery(s);
  }

  return (
    <header className="header">
      <div className="header__title">Public Health Info AI</div>

      <div className="header__search">
        {/* search icon */}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M21 21l-4.3-4.3M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <input
          type="search"
          placeholder="Search health data…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowPanel(true)}
        />

        {query && (
          <button
            className="header__clear"
            onClick={() => {
              setQuery("");
              setSuggestions([]);
              setLinks([]);
              setError("");
              setShowPanel(false);
            }}
            aria-label="Clear search"
            title="Clear"
          >
            ×
          </button>
        )}

        {/* Dropdown panel */}
        {showPanel && (suggestions.length > 0 || links.length > 0 || loading || error) && (
          <div className="header__panel">
            {/* Suggestions */}
            {suggestions.length > 0 && (
              <div className="hdr-section">
                <div className="hdr-section__title">Suggestions</div>
                <ul className="hdr-list">
                  {suggestions.map((s, i) => (
                    <li
                      key={`${s}-${i}`}
                      className="hdr-item hdr-item--phrase"
                      onMouseDown={() => onPickSuggestion(s)} // fires before input blur
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Top sources (from last fetch) */}
            {links.length > 0 && (
              <div className="hdr-section">
                <div className="hdr-section__title">Top sources</div>
                <ul className="hdr-list">
                  {links.map((link, i) => (
                    <li key={i} className="hdr-item">
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="hdr-link"
                      >
                        <div className="hdr-item__title">{link.title}</div>
                        <div className="hdr-item__source">{link.source}</div>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {loading && (
              <div className="hdr-empty">
                Loading <span className="hdr-spinner" />
              </div>
            )}
            {error && <div className="hdr-error">{error}</div>}
          </div>
        )}
      </div>

      {/* NEW: clickable Free plan pill */}
      <button
        onClick={() => setShowUpgrade(true)}
        title="You are on the Free plan — click to see Premium"
        aria-label="Free plan – upgrade options"
        style={{
          marginLeft: "12px",
          marginRight: "8px",
          padding: "6px 10px",
          borderRadius: "999px",
          border: "1px solid var(--hdr-border, #d0d4da)",
          background: "var(--hdr-chip-bg, #f7f8fa)",
          fontSize: "12px",
          lineHeight: 1,
          cursor: "pointer",
          whiteSpace: "nowrap"
        }}
      >
        Free plan
      </button>

      <div className="header__date">{today}</div>
      <div className="header__avatar" title="Profile" aria-label="Profile" />

      {/* NEW: Upgrade modal (simple, no backend) */}
      {showUpgrade && (
        <div
          onClick={() => setShowUpgrade(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="upgrade-title"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(560px, 92vw)",
              background: "#fff",
              borderRadius: "12px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
              padding: "18px 20px 16px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 id="upgrade-title" style={{ margin: 0, color: "#00897b" }}>Upgrade to Premium</h3>
              <button
                onClick={() => setShowUpgrade(false)}
                aria-label="Close upgrade dialog"
                style={{
                  border: "none",
                  background: "transparent",
                  fontSize: "22px",
                  cursor: "pointer",
                  lineHeight: 1
                }}
              >
                ×
              </button>
            </div>

            <p style={{ marginTop: "8px", color: "#444" }}>
              You’re on the <strong>Free</strong> version. Premium unlocks:
            </p>
            <ul style={{ margin: "6px 0 12px 18px", color: "#333" }}>
              <li>Unlimited report exports (CSV/PDF)</li>
              <li>Custom forecasting on your own datasets</li>
              <li>Team dashboards & priority support</li>
            </ul>

            <div style={{
              padding: "10px 12px",
              background: "#f5f7fb",
              border: "1px solid #e1e6ef",
              borderRadius: "8px",
              marginBottom: "12px"
            }}>
              <div style={{ fontWeight: 600, color: "#00897b"}}>Estimated price</div>
              <div style={{ fontSize: "14px", color: "#333" }}>
                <strong>$20–50/month</strong> per organization (demo estimate).
              </div>
              <div style={{ fontSize: "12px", color: "#666", marginTop: "4px" }}>
                Public access remains free.
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
              <button
                onClick={() => setShowUpgrade(false)}
                style={{
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "1px solid #d0d4da",
                  background: "#fff",
                  cursor: "pointer"
                }}
              >
                Not now
              </button>
              <button
                onClick={() => {
                  // demo action; you can navigate to /pricing or a checkout later
                  alert("Demo: Premium checkout not connected in this build.");
                  setShowUpgrade(false);
                }}
                style={{
                  padding: "8px 14px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#00897b",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: 600
                }}
              >
                Upgrade
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
