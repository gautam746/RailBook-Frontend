
import React, { useState } from "react";

function PnrStatus() {
  const [pnr, setPnr] = useState("");
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const checkStatus = () => {
    if (!pnr.trim()) { setError("Please enter a PNR number."); return; }
    setLoading(true);
    setError(null);
    setBooking(null);

    const token = localStorage.getItem("token") || "";

    fetch(`https://railbook-backend.onrender.com/bookings/pnr/${pnr}`, {
      headers: { "Authorization": `Bearer ${token}` },
    })
        .then(res => {
          if (!res.ok) throw new Error();
          return res.json();
        })
        .then(data => { setBooking(data); setLoading(false); })
        .catch(() => {
          setError("PNR not found. Please check and try again.");
          setLoading(false);
        });
  };

  return (
    <div className="page fade-in">
      <div className="section-header">
        <div className="icon-wrap">📋</div>
        <div>
          <h2>PNR Status</h2>
          <p>Track your booking in real-time</p>
        </div>
      </div>

      {/* Search Card */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-body">
          <div style={{ display: "flex", gap: 12, alignItems: "flex-end", flexWrap: "wrap" }}>
            <div className="field" style={{ flex: 1, minWidth: 200 }}>
              <label>PNR Number</label>
              <input
                value={pnr}
                onChange={e => setPnr(e.target.value)}
                onKeyDown={e => e.key === "Enter" && checkStatus()}
                placeholder="Enter 10-digit PNR"
                style={{ fontFamily: "'DM Mono', monospace", letterSpacing: 2 }}
              />
            </div>
            <button className="btn btn-primary btn-lg" onClick={checkStatus} disabled={loading} style={{ flexShrink: 0 }}>
              {loading ? <><span className="spinner" style={{ width: 18, height: 18 }} /> Checking…</> : "Check Status"}
            </button>
          </div>
          {error && <div className="alert alert-error fade-in" style={{ marginTop: 14 }}>❌ {error}</div>}
        </div>
      </div>

      {/* Result */}
      {booking && (
        <div className="fade-in">
          {/* PNR Display */}
          <div className="pnr-display">
            <div className="label">PNR Number</div>
            <div className="number">{pnr}</div>
            <div style={{ marginTop: 12 }}>
              <span style={{ background: "rgba(74,222,128,0.2)", color: "#4ade80", fontWeight: 700, padding: "4px 14px", borderRadius: 999, fontSize: 13 }}>
                ✓ Confirmed
              </span>
            </div>
          </div>

          {/* Train Info */}
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-body">
              <h5 style={{ fontWeight: 800, fontSize: 16, color: "#1e293b", marginBottom: 14 }}>🚆 Train Details</h5>
              <table className="info-table">
                <tbody>
                  <tr><td>Train Name</td><td>{booking.train?.trainName || "—"}</td></tr>
                  <tr><td>Train ID</td><td style={{ fontFamily: "'DM Mono', monospace" }}>#{booking.train?.id || "—"}</td></tr>
                  <tr><td>Status</td><td><span className="badge badge-green">✓ Confirmed</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Passengers */}
          <div className="card">
            <div className="card-body">
              <h5 style={{ fontWeight: 800, fontSize: 16, color: "#1e293b", marginBottom: 16 }}>
                👥 Passengers ({booking.passengers?.length || 0})
              </h5>
              {booking.passengers && booking.passengers.length > 0 ? (
                booking.passengers.map((p, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", gap: 16,
                    padding: "14px 16px",
                    background: "#f8fafc",
                    borderRadius: 10, marginBottom: 10,
                    border: "1px solid #e2e8f0",
                  }}>
                    <div style={{
                      width: 38, height: 38, borderRadius: "50%",
                      background: "linear-gradient(135deg, #22c55e, #15803d)",
                      color: "#fff", fontWeight: 800, fontSize: 14,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}>{i + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, color: "#1e293b" }}>{p.name}</div>
                      <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>
                        Age: {p.age} · {p.gender}
                      </div>
                    </div>
                    <span className="badge badge-green">✓ Confirmed</span>
                  </div>
                ))
              ) : (
                <div className="empty-state"><p>No passenger details found</p></div>
              )}
            </div>
          </div>
        </div>
      )}

      {!booking && !loading && !error && (
        <div style={{ textAlign: "center", padding: "48px 0", color: "#94a3b8" }}>
          <div style={{ fontSize: 52, marginBottom: 14 }}>🔍</div>
          <p style={{ fontWeight: 600, fontSize: 15 }}>Enter your PNR to check booking status</p>
        </div>
      )}
    </div>
  );
}

export default PnrStatus;
