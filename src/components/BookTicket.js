import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PaymentModal from "./PaymentModal";

const CLASS_PRICE = { "SL": 450, "3A": 1100, "2A": 1600, "1A": 2800, "CC": 700, "EC": 1400 };
const CLASSES = ["SL", "3A", "2A", "1A", "CC"];

function BookTicket({ trainId, trainName = "Train", seats = 0 }) {
  const navigate = useNavigate();

  const [open, setOpen]               = useState(false);
  const [selectedClass, setClass]     = useState("SL");
  const [passengers, setPassengers]   = useState([{ name: "", age: "", gender: "" }]);
  const [step, setStep]               = useState(1);
  const [showPayment, setShowPayment] = useState(false);
  const [booked, setBooked]           = useState(null);
  const [loading, setLoading]         = useState(false);
  const [formErr, setFormErr]         = useState(null);

  const userId = localStorage.getItem("userId") || 1;
  const token  = localStorage.getItem("token")  || "";

  const pricePerHead = CLASS_PRICE[selectedClass] || 800;
  const totalAmount  = pricePerHead * passengers.length;

  const handleChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const addPassenger = () => {
    if (passengers.length >= 6) return;
    setPassengers([...passengers, { name: "", age: "", gender: "" }]);
  };

  const removePassenger = (index) => {
    if (passengers.length === 1) return;
    setPassengers(passengers.filter((_, i) => i !== index));
  };

  const validatePassengers = () => {
    const bad = passengers.some(p => !p.name.trim() || !p.age || !p.gender);
    if (bad) { setFormErr("Please fill all passenger details."); return false; }
    setFormErr(null); return true;
  };

  const handlePaymentSuccess = (paymentId) => {
    setShowPayment(false);
    setLoading(true);

    const data = { userId: Number(userId), trainId, passengers };

    fetch("https://railbook-backend.onrender.com/bookings/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    })
        .then(res => {
          if (!res.ok) throw new Error();
          return res.json();
        })
        .then(data => {
          setBooked({ pnr: data.pnr, paymentId });
          setLoading(false);
          setStep(3);
        })
        .catch((err) => {
          console.error("Booking failed:", err);
          alert("Booking failed! Please check console.");
          setLoading(false);
        });
  };

  const reset = () => {
    setOpen(false); setStep(1);
    setPassengers([{ name: "", age: "", gender: "" }]);
    setBooked(null); setFormErr(null); setClass("SL");
  };

  if (!open) return (
      <div style={{ marginTop: 16 }}>
        <button onClick={() => {
          if (!token) {
            // ✅ Alert nahi, seedha login page pe navigate
            navigate("/login");
            return;
          }
          setOpen(true);
        }} style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "10px 20px",
          background: seats > 0 ? "linear-gradient(135deg,#22c55e,#15803d)" : "#f1f5f9",
          color: seats > 0 ? "#fff" : "#94a3b8",
          border: "none", borderRadius: 10,
          fontWeight: 700, fontSize: 14, cursor: seats > 0 ? "pointer" : "default",
          fontFamily: "inherit", boxShadow: seats > 0 ? "0 4px 14px rgba(34,197,94,0.3)" : "none",
          transition: "all 0.2s",
        }}>
          {seats > 0 ? "🎫 Book Now" : "⛔ Sold Out"}
        </button>
      </div>
  );

  if (step === 3 && booked) return (
      <div className="fade-in" style={{ marginTop: 16 }}>
        <div style={{ background: "linear-gradient(135deg,#f0fdf4,#dcfce7)", border: "1px solid #bbf7d0", borderRadius: 14, padding: 24 }}>
          <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,#22c55e,#15803d)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>✓</div>
            <div style={{ flex: 1 }}>
              <h5 style={{ fontWeight: 800, color: "#15803d", margin: "0 0 4px" }}>Ticket Booked Successfully!</h5>
              <div style={{ fontSize: 13, color: "#16a34a", marginBottom: 12 }}>Payment confirmed · ID: {booked.paymentId}</div>
              <div style={{ background: "#fff", border: "1px solid #bbf7d0", borderRadius: 10, padding: "12px 16px", display: "inline-block" }}>
                <div style={{ fontSize: 11, color: "#86efac", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>PNR Number</div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 22, fontWeight: 700, color: "#15803d", letterSpacing: 3, marginTop: 2 }}>{booked.pnr}</div>
              </div>
              <div style={{ marginTop: 14 }}>
                <button onClick={reset} className="btn btn-secondary btn-sm">+ Book Another</button>
              </div>
            </div>
          </div>
        </div>
      </div>
  );

  return (
      <div className="fade-in" style={{ marginTop: 16 }}>
        <div style={{ display: "flex", gap: 0, marginBottom: 20, background: "#f8fafc", borderRadius: 10, padding: 4, border: "1px solid #e2e8f0" }}>
          {["Passenger Details", "Review & Pay"].map((s, i) => (
              <div key={s} style={{
                flex: 1, textAlign: "center", padding: "8px 4px",
                borderRadius: 8, fontSize: 13, fontWeight: 700,
                background: step === i + 1 ? "linear-gradient(135deg,#22c55e,#15803d)" : "transparent",
                color: step === i + 1 ? "#fff" : step > i + 1 ? "#22c55e" : "#94a3b8",
                transition: "all 0.25s",
              }}>
                {step > i + 1 ? "✓ " : `${i + 1}. `}{s}
              </div>
          ))}
        </div>

        {step === 1 && (
            <div>
              <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
                {CLASSES.map(cls => (
                    <button key={cls} onClick={() => setClass(cls)} style={{
                      padding: "6px 14px", borderRadius: 8, border: "2px solid",
                      borderColor: selectedClass === cls ? "#22c55e" : "#e2e8f0",
                      background: selectedClass === cls ? "#f0fdf4" : "#fff",
                      color: selectedClass === cls ? "#15803d" : "#475569",
                      fontWeight: 700, fontSize: 13, cursor: "pointer",
                      fontFamily: "inherit", transition: "all 0.15s",
                    }}>
                      {cls}
                      <span style={{ fontSize: 11, display: "block", fontWeight: 500, color: selectedClass === cls ? "#22c55e" : "#94a3b8" }}>
                  ₹{CLASS_PRICE[cls]}
                </span>
                    </button>
                ))}
              </div>

              {passengers.map((p, index) => (
                  <div key={index} className="passenger-card">
                    <div className="passenger-card-header">
                      <span style={{ fontSize: 13, fontWeight: 800, color: "#15803d" }}>🧑 Passenger {index + 1}</span>
                      {passengers.length > 1 && (
                          <button onClick={() => removePassenger(index)}
                                  style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: 20 }}>×</button>
                      )}
                    </div>
                    <div className="passenger-grid">
                      <div className="field">
                        <label>Full Name</label>
                        <input placeholder="e.g. Rahul Sharma" value={p.name}
                               onChange={e => handleChange(index, "name", e.target.value)} />
                      </div>
                      <div className="field">
                        <label>Age</label>
                        <input type="number" placeholder="25" min="1" max="120" value={p.age}
                               onChange={e => handleChange(index, "age", e.target.value)} />
                      </div>
                      <div className="field">
                        <label>Gender</label>
                        <select value={p.gender} onChange={e => handleChange(index, "gender", e.target.value)}>
                          <option value="">Select</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>
              ))}

              {formErr && <div className="alert alert-error fade-in" style={{ marginBottom: 12 }}>❌ {formErr}</div>}

              <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                {passengers.length < 6 && (
                    <button className="btn btn-secondary" onClick={addPassenger} style={{ flex: 1, minWidth: 140 }}>+ Add Passenger</button>
                )}
                <button className="btn btn-primary" style={{ flex: 2, minWidth: 140 }}
                        onClick={() => { if (validatePassengers()) setStep(2); }}>
                  Review Details →
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>Cancel</button>
              </div>
            </div>
        )}

        {step === 2 && (
            <div>
              <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20, marginBottom: 16 }}>
                <h5 style={{ fontWeight: 800, fontSize: 15, color: "#1e293b", marginBottom: 14 }}>🧾 Fare Summary</h5>
                <table className="info-table">
                  <tbody>
                  {passengers.map((p, i) => (
                      <tr key={i}>
                        <td>{p.name} ({selectedClass})</td>
                        <td>₹{pricePerHead.toLocaleString("en-IN")}</td>
                      </tr>
                  ))}
                  <tr>
                    <td style={{ fontWeight: 800, fontSize: 16, color: "#1e293b", paddingTop: 14 }}>Total</td>
                    <td style={{ fontWeight: 900, fontSize: 20, color: "#22c55e", paddingTop: 14 }}>₹{totalAmount.toLocaleString("en-IN")}</td>
                  </tr>
                  </tbody>
                </table>
              </div>

              <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 14, padding: 20, marginBottom: 16 }}>
                <h5 style={{ fontWeight: 800, fontSize: 14, color: "#15803d", marginBottom: 12 }}>👥 Passengers</h5>
                {passengers.map((p, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: i < passengers.length - 1 ? "1px solid #bbf7d0" : "none", fontSize: 14 }}>
                      <span style={{ fontWeight: 700, color: "#1e293b" }}>{p.name}</span>
                      <span style={{ color: "#64748b" }}>Age {p.age} · {p.gender}</span>
                    </div>
                ))}
              </div>

              {loading && (
                  <div style={{ textAlign: "center", padding: "20px 0", color: "#64748b" }}>
                    <span className="spinner" style={{ width: 24, height: 24 }} />
                    <span style={{ marginLeft: 10 }}>Confirming your booking…</span>
                  </div>
              )}

              {!loading && (
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <button className="btn btn-secondary" onClick={() => setStep(1)} style={{ flex: 1, minWidth: 100 }}>← Edit</button>
                    <button className="btn btn-primary btn-lg" onClick={() => setShowPayment(true)} style={{ flex: 2, minWidth: 160 }}>
                      💳 Pay ₹{totalAmount.toLocaleString("en-IN")}
                    </button>
                  </div>
              )}
            </div>
        )}

        {showPayment && (
            <PaymentModal
                amount={totalAmount}
                trainName={trainName}
                passengers={passengers}
                onSuccess={handlePaymentSuccess}
                onClose={() => setShowPayment(false)}
            />
        )}
      </div>
  );
}

export default BookTicket;
