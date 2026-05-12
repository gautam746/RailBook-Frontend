import React, { useState } from "react";
import BookTicket from "./BookTicket";

function SearchTrain() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState(null);

  const swap = () => {
    const t = source;
    setSource(destination);
    setDestination(t);
  };

  const searchTrain = () => {
    if (!source.trim() || !destination.trim()) {
      setError("Please enter both source and destination.");
      return;
    }
    setLoading(true);
    setError(null);
    setSearched(false);

    // Token header add kiya - agar backend auth require karta hai
    const token = localStorage.getItem("token");
    const headers = { "Content-Type": "application/json" };
    if (token) headers["Authorization"] = `Bearer ${token}`;

    fetch(
        `https://railbook-backend.onrender.com/trains/search?source=${encodeURIComponent(source.trim())}&destination=${encodeURIComponent(destination.trim())}`,
        { headers }
    )
        .then(res => {
          if (!res.ok) throw new Error("Server error");
          return res.json();
        })
        .then(data => {
          setTrains(Array.isArray(data) ? data : []);
          setSearched(true);
          setLoading(false);
        })
        .catch(() => {
          setError("Failed to fetch trains. Please try again.");
          setLoading(false);
        });
  };

  return (
      <div className="page-wide fade-in">
        {/* Hero Search Card */}
        <div style={{
          background: "linear-gradient(135deg, #15803d 0%, #166534 50%, #14532d 100%)",
          borderRadius: 20,
          padding: "32px 24px",
          marginBottom: 32,
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Decorative circles */}
          <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
          <div style={{ position: "absolute", bottom: -30, left: "30%", width: 150, height: 150, borderRadius: "50%", background: "rgba(255,255,255,0.03)" }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ marginBottom: 20 }}>
              <h1 style={{ color: "#fff", fontWeight: 800, fontSize: "clamp(20px,3vw,30px)", letterSpacing: -0.5, margin: 0 }}>
                Search Trains 🚆
              </h1>
              <p style={{ color: "#86efac", fontSize: 14, marginTop: 6 }}>Find and book train tickets instantly</p>
            </div>

            {/* Search Bar - MOBILE FIXED */}
            <div style={{
              background: "#fff",
              borderRadius: 14,
              padding: "20px 18px",
            }}>
              {/* Source & Destination stacked on mobile */}
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

                {/* Source */}
                <div>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 6 }}>
                    🚉 From
                  </label>
                  <input
                      value={source}
                      onChange={e => setSource(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && searchTrain()}
                      placeholder="e.g. New Delhi"
                      style={{
                        width: "100%", padding: "10px 0",
                        border: "none", borderBottom: "2px solid #22c55e",
                        fontSize: 16, fontWeight: 700, color: "#1e293b",
                        background: "transparent", outline: "none", fontFamily: "inherit",
                        boxSizing: "border-box",
                      }}
                  />
                </div>

                {/* Swap button - centered */}
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
                  <button onClick={swap} style={{
                    width: 36, height: 36, borderRadius: "50%",
                    border: "2px solid #e2e8f0", background: "#fff",
                    cursor: "pointer", fontSize: 16,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, transition: "all 0.2s",
                  }}
                          onMouseEnter={e => { e.currentTarget.style.background = "#22c55e"; e.currentTarget.style.borderColor = "#22c55e"; e.currentTarget.style.color = "#fff"; }}
                          onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.color = "#000"; }}
                  >⇄</button>
                  <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
                </div>

                {/* Destination */}
                <div>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 6 }}>
                    🏁 To
                  </label>
                  <input
                      value={destination}
                      onChange={e => setDestination(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && searchTrain()}
                      placeholder="e.g. Mumbai"
                      style={{
                        width: "100%", padding: "10px 0",
                        border: "none", borderBottom: "2px solid #22c55e",
                        fontSize: 16, fontWeight: 700, color: "#1e293b",
                        background: "transparent", outline: "none", fontFamily: "inherit",
                        boxSizing: "border-box",
                      }}
                  />
                </div>

                {/* Search Button - full width on mobile */}
                <button
                    className="btn btn-primary"
                    onClick={searchTrain}
                    disabled={loading}
                    style={{
                      width: "100%",
                      padding: "14px",
                      fontSize: 16,
                      borderRadius: 10,
                      marginTop: 4,
                    }}
                >
                  {loading
                      ? <><span className="spinner" style={{ width: 18, height: 18 }} /> Searching…</>
                      : "🔍 Search"}
                </button>
              </div>
            </div>

            {error && (
                <div className="alert alert-error fade-in" style={{ marginTop: 14 }}>
                  ❌ {error}
                </div>
            )}
          </div>
        </div>

        {/* Results */}
        {searched && (
            <div className="fade-in">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, flexWrap: "wrap", gap: 8 }}>
                <div>
                  <h2 style={{ fontWeight: 800, fontSize: "clamp(16px,2.5vw,20px)", color: "#1e293b", margin: 0 }}>
                    {source} → {destination}
                  </h2>
                  <p style={{ color: "#64748b", fontSize: 13, marginTop: 3 }}>
                    {trains.length} train{trains.length !== 1 ? "s" : ""} found
                  </p>
                </div>
              </div>

              {trains.length === 0 ? (
                  <div className="empty-state card">
                    <div className="icon">🚫</div>
                    <h4>No Trains Found</h4>
                    <p>Try different source or destination</p>
                  </div>
              ) : (
                  trains.map(train => (
                      <div className="train-card fade-in" key={train.id}>
                        {/* Train Name & Badge */}
                        <div style={{ display: "flex", alignItems: "flex-start", gap: 10, flexWrap: "wrap" }}>
                  <span style={{
                    background: "#f0fdf4", color: "#15803d",
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 12, fontWeight: 600,
                    padding: "3px 10px", borderRadius: 6,
                    border: "1px solid #bbf7d0",
                    flexShrink: 0,
                  }}>#{train.id}</span>
                          <h4 style={{ fontWeight: 800, fontSize: "clamp(15px,2vw,18px)", color: "#1e293b", margin: 0, flex: 1 }}>{train.trainName}</h4>
                          <span style={{
                            fontSize: 12, fontWeight: 700,
                            padding: "4px 12px", borderRadius: 999,
                            background: train.availableSeats > 10 ? "#f0fdf4" : "#fef9c3",
                            color: train.availableSeats > 10 ? "#15803d" : "#92400e",
                            border: `1px solid ${train.availableSeats > 10 ? "#bbf7d0" : "#fde68a"}`,
                            whiteSpace: "nowrap",
                          }}>
                    💺 {train.availableSeats} seats
                  </span>
                        </div>

                        {/* Route Visual */}
                        <div className="train-route">
                          <div className="station">
                            <div className="code">{source.toUpperCase().slice(0, 4)}</div>
                          </div>
                          <div className="line">
                            <div className="dur">Direct</div>
                            <div className="track" />
                          </div>
                          <div className="station" style={{ textAlign: "right" }}>
                            <div className="code">{destination.toUpperCase().slice(0, 4)}</div>
                          </div>
                        </div>

                        <div className="divider" style={{ margin: "12px 0" }} />
                        <BookTicket trainId={train.id} trainName={train.trainName} seats={train.availableSeats} />
                      </div>
                  ))
              )}
            </div>
        )}

        {!searched && !loading && (
            <div style={{ textAlign: "center", padding: "48px 0", color: "#94a3b8" }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>🚉</div>
              <p style={{ fontWeight: 600, fontSize: 16 }}>Enter source & destination to find trains</p>
            </div>
        )}
      </div>
  );
}

export default SearchTrain;
