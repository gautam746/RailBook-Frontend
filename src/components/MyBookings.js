import React, { useState, useEffect } from "react";

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading]   = useState(true);
    const [error, setError]       = useState(null);
    const [cancelling, setCancelling] = useState(null);

    const userId = localStorage.getItem("userId");
    const token  = localStorage.getItem("token");

    useEffect(() => {
        if (!userId || !token) {
            setError("Please login to view your bookings.");
            setLoading(false);
            return;
        }
        fetchBookings();
    }, []);

    const fetchBookings = () => {
        setLoading(true);
        fetch(`https://railbook-backend.onrender.com/bookings/user/${userId}`, {
            headers: { "Authorization": `Bearer ${token}` },
        })
            .then(res => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then(data => { setBookings(data); setLoading(false); })
            .catch(() => { setError("Failed to load bookings."); setLoading(false); });
    };

    const cancelTicket = (pnr) => {
        if (!window.confirm("Cancel this ticket?")) return;
        setCancelling(pnr);
        fetch(`https://railbook-backend.onrender.com/bookings/cancel/${pnr}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${token}` },
        })
            .then(res => {
                if (!res.ok) throw new Error();
                setBookings(prev => prev.filter(b => b.pnr !== pnr));
                setCancelling(null);
            })
            .catch(() => { alert("Cancellation failed."); setCancelling(null); });
    };

    if (!userId || !token) return (
        <div className="page fade-in">
            <div style={{ textAlign: "center", padding: "64px 0" }}>
                <div style={{ fontSize: 52, marginBottom: 16 }}>🔒</div>
                <h3 style={{ fontWeight: 800, color: "#1e293b" }}>Login Required</h3>
                <p style={{ color: "#64748b" }}>Please login to view your bookings.</p>
                <a href="/login" className="btn btn-primary" style={{ marginTop: 16, display: "inline-block" }}>Go to Login</a>
            </div>
        </div>
    );

    return (
        <div className="page fade-in">
            <div className="section-header">
                <div className="icon-wrap">🎫</div>
                <div>
                    <h2>My Bookings</h2>
                    <p>Manage your train tickets</p>
                </div>
            </div>

            {loading && (
                <div style={{ textAlign: "center", padding: "48px 0" }}>
                    <span className="spinner" style={{ width: 32, height: 32 }} />
                    <p style={{ color: "#64748b", marginTop: 12 }}>Loading your bookings…</p>
                </div>
            )}

            {error && !loading && (
                <div className="alert alert-error">{error}</div>
            )}

            {!loading && !error && bookings.length === 0 && (
                <div style={{ textAlign: "center", padding: "64px 0", color: "#94a3b8" }}>
                    <div style={{ fontSize: 52, marginBottom: 16 }}>🎫</div>
                    <h4 style={{ fontWeight: 700, color: "#475569" }}>No bookings yet</h4>
                    <p style={{ fontSize: 14 }}>Your booked tickets will appear here</p>
                    <a href="/" className="btn btn-primary" style={{ marginTop: 16, display: "inline-block" }}>Search Trains</a>
                </div>
            )}

            {!loading && bookings.map(b => (
                <div className="card fade-in" key={b.id} style={{ marginBottom: 16 }}>
                    <div className="card-body">

                        {/* Header */}
                        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                            <div>
                                <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>PNR Number</div>
                                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 18, fontWeight: 700, color: "#15803d", letterSpacing: 2 }}>{b.pnr}</div>
                            </div>
                            <span style={{
                                fontSize: 12, fontWeight: 700, padding: "4px 12px",
                                background: "#f0fdf4", color: "#15803d",
                                border: "1px solid #bbf7d0", borderRadius: 999,
                            }}>✓ Confirmed</span>
                        </div>

                        {/* Train Info */}
                        <div style={{ background: "#f8fafc", borderRadius: 10, padding: "12px 16px", marginBottom: 14, border: "1px solid #e2e8f0" }}>
                            <div style={{ fontWeight: 800, fontSize: 15, color: "#1e293b", marginBottom: 4 }}>
                                🚆 {b.train?.trainName || "Train"}
                            </div>
                            <div style={{ fontSize: 13, color: "#64748b" }}>
                                {b.train?.source} → {b.train?.destination}
                                {b.train?.departureTime && ` · ${b.train.departureTime}`}
                            </div>
                        </div>

                        {/* Passengers */}
                        {b.passengers && b.passengers.length > 0 && (
                            <div style={{ marginBottom: 14 }}>
                                <div style={{ fontSize: 12, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 8 }}>
                                    👥 Passengers ({b.passengers.length})
                                </div>
                                {b.passengers.map((p, i) => (
                                    <div key={i} style={{
                                        display: "flex", alignItems: "center", gap: 12,
                                        padding: "8px 12px", background: "#f8fafc",
                                        borderRadius: 8, marginBottom: 6, border: "1px solid #e2e8f0",
                                        fontSize: 13,
                                    }}>
                                        <div style={{
                                            width: 28, height: 28, borderRadius: "50%",
                                            background: "linear-gradient(135deg,#22c55e,#15803d)",
                                            color: "#fff", fontWeight: 800, fontSize: 12,
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            flexShrink: 0,
                                        }}>{i + 1}</div>
                                        <span style={{ fontWeight: 700, color: "#1e293b" }}>{p.name}</span>
                                        <span style={{ color: "#64748b" }}>Age {p.age} · {p.gender}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Cancel Button */}
                        <button
                            onClick={() => cancelTicket(b.pnr)}
                            disabled={cancelling === b.pnr}
                            style={{
                                padding: "8px 18px", borderRadius: 8,
                                border: "1.5px solid #fca5a5",
                                background: cancelling === b.pnr ? "#f1f5f9" : "#fff",
                                color: "#dc2626", fontWeight: 700, fontSize: 13,
                                cursor: cancelling === b.pnr ? "default" : "pointer",
                                fontFamily: "inherit", transition: "all 0.2s",
                            }}
                            onMouseEnter={e => { if (cancelling !== b.pnr) { e.currentTarget.style.background = "#fef2f2"; } }}
                            onMouseLeave={e => { e.currentTarget.style.background = "#fff"; }}
                        >
                            {cancelling === b.pnr ? "Cancelling…" : "🗑 Cancel Ticket"}
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default MyBookings;