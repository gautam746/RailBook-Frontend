import React, { useState, useEffect } from "react";


function PaymentModal({ amount, trainName, passengers, onSuccess, onClose }) {
  const [step, setStep]           = useState("choose");   // choose | upi | card | netbank | processing | done | failed
  const [upiId, setUpiId]         = useState("");
  const [upiError, setUpiError]   = useState("");
  const [cardNo, setCardNo]       = useState("");
  const [expiry, setExpiry]       = useState("");
  const [cvv, setCvv]             = useState("");
  const [cardName, setCardName]   = useState("");
  const [cardErr, setCardErr]     = useState("");
  const [bank, setBank]           = useState("");
  const [countdown, setCountdown] = useState(3);

  /* fake countdown after "processing" */
  useEffect(() => {
    if (step === "processing") {
      const t = setTimeout(() => setStep("done"), 2800);
      return () => clearTimeout(t);
    }
    if (step === "done") {
      const id = "pay_" + Math.random().toString(36).slice(2, 12).toUpperCase();
      const t  = setTimeout(() => onSuccess(id), 1200);
      return () => clearTimeout(t);
    }
  }, [step]);

  /* UPI id format validate */
  const validateUpi = (id) => /^[\w.\-]{2,}@[\w]{2,}$/.test(id);

  const payUpi = () => {
    if (!validateUpi(upiId)) { setUpiError("Enter a valid UPI ID (e.g. name@upi)"); return; }
    setUpiError(""); setStep("processing");
  };

  /* Card format helpers */
  const formatCard   = v => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = v => { const d = v.replace(/\D/g, "").slice(0, 4); return d.length > 2 ? d.slice(0,2)+"/"+d.slice(2) : d; };

  const payCard = () => {
    if (cardNo.replace(/\s/g,"").length < 16) { setCardErr("Enter valid 16-digit card number"); return; }
    if (expiry.length < 5) { setCardErr("Enter valid expiry MM/YY"); return; }
    if (cvv.length < 3)    { setCardErr("Enter valid CVV"); return; }
    if (!cardName.trim())  { setCardErr("Enter cardholder name"); return; }
    setCardErr(""); setStep("processing");
  };

  const payNetbank = () => {
    if (!bank) return;
    setStep("processing");
  };

  const upiApps = [
    { name: "Google Pay",  icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Google_Pay_Logo.svg/512px-Google_Pay_Logo.svg.png", id: "gpay" },
    { name: "PhonePe",     icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/PhonePe_Logo.png/220px-PhonePe_Logo.png", id: "phonepe" },
    { name: "Paytm",       icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Paytm_logo.png/220px-Paytm_logo.png", id: "paytm" },
    { name: "BHIM UPI",    icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/BHIM_svg_logo.svg/220px-BHIM_svg_logo.svg.png", id: "bhim" },
  ];

  const banks = ["State Bank of India","HDFC Bank","ICICI Bank","Axis Bank","Punjab National Bank","Bank of Baroda","Kotak Mahindra Bank","Yes Bank"];

  const overlay = {
    position: "fixed", inset: 0, zIndex: 1000,
    background: "rgba(15,23,42,0.7)",
    backdropFilter: "blur(4px)",
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: 20,
  };

  const modal = {
    background: "#fff", borderRadius: 20,
    width: "100%", maxWidth: 440,
    maxHeight: "90vh", overflowY: "auto",
    boxShadow: "0 24px 60px rgba(0,0,0,0.25)",
    animation: "fadeIn 0.25s ease",
  };

  /* ── Amount strip (shown on all steps) ── */
  const AmountStrip = () => (
    <div style={{
      background: "linear-gradient(135deg,#15803d,#166534)",
      padding: "18px 24px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      <div>
        <div style={{ fontSize: 12, color: "#86efac", fontWeight: 700, letterSpacing: 0.5 }}>TOTAL AMOUNT</div>
        <div style={{ fontSize: 28, fontWeight: 900, color: "#fff", letterSpacing: -0.5 }}>₹{amount.toLocaleString("en-IN")}</div>
        <div style={{ fontSize: 12, color: "#86efac", marginTop: 2 }}>{trainName} · {passengers.length} passenger{passengers.length !== 1 ? "s" : ""}</div>
      </div>
      <button onClick={onClose} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "50%", width: 32, height: 32, color: "#fff", cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
    </div>
  );

  /* ── PROCESSING ── */
  if (step === "processing") return (
    <div style={overlay}>
      <div style={{ ...modal, padding: 48, textAlign: "center" }}>
        <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#f0fdf4", border: "3px solid #22c55e", margin: "0 auto 24px", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <span style={{ fontSize: 28 }}>💳</span>
          <div style={{
            position: "absolute", inset: -4,
            borderRadius: "50%",
            border: "3px solid transparent",
            borderTopColor: "#22c55e",
            animation: "spin 0.8s linear infinite",
          }} />
        </div>
        <h3 style={{ fontWeight: 800, color: "#1e293b", marginBottom: 8 }}>Processing Payment…</h3>
        <p style={{ color: "#64748b", fontSize: 14 }}>Please do not close this window</p>
        <div style={{ marginTop: 24, display: "flex", gap: 6, justifyContent: "center" }}>
          {[0,1,2].map(i => (
            <div key={i} style={{
              width: 8, height: 8, borderRadius: "50%", background: "#22c55e",
              animation: `bounce 0.9s ease ${i*0.2}s infinite alternate`,
            }} />
          ))}
        </div>
      </div>
    </div>
  );

  /* ── DONE ── */
  if (step === "done") return (
    <div style={overlay}>
      <div style={{ ...modal, padding: 48, textAlign: "center" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg,#22c55e,#15803d)", margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, boxShadow: "0 8px 24px rgba(34,197,94,0.3)" }}>✓</div>
        <h3 style={{ fontWeight: 900, fontSize: 22, color: "#1e293b", marginBottom: 8 }}>Payment Successful!</h3>
        <p style={{ color: "#64748b", fontSize: 14 }}>Redirecting to your ticket…</p>
      </div>
    </div>
  );

  /* ── CHOOSE METHOD ── */
  if (step === "choose") return (
    <div style={overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={modal} className="fade-in">
        <AmountStrip />
        <div style={{ padding: "24px" }}>
          <h4 style={{ fontWeight: 800, color: "#1e293b", marginBottom: 4, fontSize: 16 }}>Choose Payment Method</h4>
          <p style={{ color: "#64748b", fontSize: 13, marginBottom: 20 }}>All payments are 100% secure & encrypted</p>

          {[
            { id: "upi",     icon: "📱", label: "UPI / QR Code",         sub: "GPay, PhonePe, Paytm, BHIM", badge: "Recommended" },
            { id: "card",    icon: "💳", label: "Credit / Debit Card",    sub: "Visa, Mastercard, RuPay" },
            { id: "netbank", icon: "🏦", label: "Net Banking",            sub: "All major banks supported" },
          ].map(m => (
            <div key={m.id}
              onClick={() => setStep(m.id)}
              style={{
                display: "flex", alignItems: "center", gap: 14,
                padding: "14px 16px", borderRadius: 12,
                border: "2px solid #e2e8f0", marginBottom: 10,
                cursor: "pointer", transition: "all 0.18s",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#22c55e"; e.currentTarget.style.background = "#f0fdf4"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.background = "#fff"; }}
            >
              <div style={{ width: 42, height: 42, borderRadius: 10, background: "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{m.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: "#1e293b" }}>{m.label}</span>
                  {m.badge && <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 8px", background: "#f0fdf4", color: "#15803d", border: "1px solid #bbf7d0", borderRadius: 999 }}>{m.badge}</span>}
                </div>
                <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{m.sub}</div>
              </div>
              <span style={{ color: "#cbd5e1", fontSize: 18 }}>›</span>
            </div>
          ))}

          <div style={{ marginTop: 16, padding: "12px 16px", background: "#f8fafc", borderRadius: 10, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 16 }}>🔒</span>
            <span style={{ fontSize: 12, color: "#64748b" }}>256-bit SSL encryption · PCI DSS compliant · RBI authorised</span>
          </div>
        </div>
      </div>
    </div>
  );

  /* ── UPI ── */
  if (step === "upi") return (
    <div style={overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={modal} className="fade-in">
        <AmountStrip />
        <div style={{ padding: 24 }}>
          <button onClick={() => setStep("choose")} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontWeight: 700, fontSize: 13, marginBottom: 16, padding: 0 }}>← Back</button>

          <h4 style={{ fontWeight: 800, color: "#1e293b", marginBottom: 16, fontSize: 16 }}>Pay with UPI</h4>

          {/* UPI Apps */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
            {upiApps.map(app => (
              <div key={app.id} onClick={() => setStep("processing")}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "12px 14px", border: "2px solid #e2e8f0", borderRadius: 10,
                  cursor: "pointer", transition: "all 0.18s",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#22c55e"; e.currentTarget.style.background = "#f0fdf4"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.background = "#fff"; }}
              >
                <img src={app.icon} alt={app.name} style={{ width: 28, height: 28, objectFit: "contain" }}
                  onError={e => { e.target.style.display = "none"; }} />
                <span style={{ fontWeight: 700, fontSize: 13, color: "#1e293b" }}>{app.name}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 0" }}>
            <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
            <span style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600 }}>OR PAY WITH UPI ID</span>
            <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
          </div>

          <div className="field" style={{ marginBottom: 14 }}>
            <label>Enter UPI ID</label>
            <input
              value={upiId}
              onChange={e => { setUpiId(e.target.value); setUpiError(""); }}
              placeholder="yourname@upi"
              style={{ fontFamily: "'DM Mono', monospace", letterSpacing: 1 }}
              onKeyDown={e => e.key === "Enter" && payUpi()}
            />
            {upiError && <span style={{ fontSize: 12, color: "#dc2626", marginTop: 4, display: "block" }}>⚠ {upiError}</span>}
          </div>

          <button className="btn btn-primary btn-lg btn-block" onClick={payUpi}>
            Pay ₹{amount.toLocaleString("en-IN")} →
          </button>
        </div>
      </div>
    </div>
  );

  /* ── CARD ── */
  if (step === "card") return (
    <div style={overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={modal} className="fade-in">
        <AmountStrip />
        <div style={{ padding: 24 }}>
          <button onClick={() => setStep("choose")} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontWeight: 700, fontSize: 13, marginBottom: 16, padding: 0 }}>← Back</button>

          <h4 style={{ fontWeight: 800, color: "#1e293b", marginBottom: 20, fontSize: 16 }}>Credit / Debit Card</h4>

          {/* Card Preview */}
          <div style={{
            background: "linear-gradient(135deg,#1e293b,#0f172a)",
            borderRadius: 14, padding: "22px 24px",
            marginBottom: 22, color: "#fff",
            boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", background: "rgba(34,197,94,0.1)" }} />
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 12 }}>CARD NUMBER</div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 18, letterSpacing: 3, color: cardNo ? "#fff" : "#334155", marginBottom: 20 }}>
              {cardNo || "•••• •••• •••• ••••"}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <div>
                <div style={{ fontSize: 10, color: "#64748b", marginBottom: 2 }}>CARDHOLDER</div>
                <div style={{ fontWeight: 700, color: cardName ? "#fff" : "#334155", fontSize: 14 }}>{cardName || "YOUR NAME"}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 10, color: "#64748b", marginBottom: 2 }}>EXPIRES</div>
                <div style={{ fontFamily: "'DM Mono', monospace", color: expiry ? "#fff" : "#334155" }}>{expiry || "MM/YY"}</div>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="field">
              <label>Card Number</label>
              <input value={cardNo} onChange={e => setCardNo(formatCard(e.target.value))} placeholder="1234 5678 9012 3456"
                style={{ fontFamily: "'DM Mono', monospace", letterSpacing: 2 }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div className="field">
                <label>Expiry</label>
                <input value={expiry} onChange={e => setExpiry(formatExpiry(e.target.value))} placeholder="MM/YY"
                  style={{ fontFamily: "'DM Mono', monospace" }} />
              </div>
              <div className="field">
                <label>CVV</label>
                <input value={cvv} onChange={e => setCvv(e.target.value.replace(/\D/g,"").slice(0,4))} placeholder="•••"
                  type="password" style={{ fontFamily: "'DM Mono', monospace" }} />
              </div>
            </div>
            <div className="field">
              <label>Cardholder Name</label>
              <input value={cardName} onChange={e => setCardName(e.target.value)} placeholder="As printed on card" />
            </div>

            {cardErr && <div className="alert alert-error">⚠ {cardErr}</div>}
            <button className="btn btn-primary btn-lg btn-block" onClick={payCard}>Pay ₹{amount.toLocaleString("en-IN")} →</button>
          </div>
        </div>
      </div>
    </div>
  );

  /* ── NET BANKING ── */
  if (step === "netbank") return (
    <div style={overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={modal} className="fade-in">
        <AmountStrip />
        <div style={{ padding: 24 }}>
          <button onClick={() => setStep("choose")} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontWeight: 700, fontSize: 13, marginBottom: 16, padding: 0 }}>← Back</button>
          <h4 style={{ fontWeight: 800, color: "#1e293b", marginBottom: 20, fontSize: 16 }}>Net Banking</h4>

          <div style={{ display: "flex", flexDirection: "column", gap: 0, borderRadius: 12, overflow: "hidden", border: "1px solid #e2e8f0" }}>
            {banks.map((b, i) => (
              <div key={b} onClick={() => setBank(b)}
                style={{
                  display: "flex", alignItems: "center", gap: 14,
                  padding: "13px 16px", cursor: "pointer",
                  borderBottom: i < banks.length - 1 ? "1px solid #f1f5f9" : "none",
                  background: bank === b ? "#f0fdf4" : "#fff",
                  transition: "background 0.15s",
                }}
                onMouseEnter={e => { if (bank !== b) e.currentTarget.style.background = "#f8fafc"; }}
                onMouseLeave={e => { if (bank !== b) e.currentTarget.style.background = "#fff"; }}
              >
                <div style={{
                  width: 20, height: 20, borderRadius: "50%",
                  border: `2px solid ${bank === b ? "#22c55e" : "#cbd5e1"}`,
                  background: bank === b ? "#22c55e" : "#fff",
                  flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {bank === b && <span style={{ color: "#fff", fontSize: 12, fontWeight: 900 }}>✓</span>}
                </div>
                <span style={{ fontWeight: bank === b ? 700 : 500, color: "#1e293b", fontSize: 14 }}>🏦 {b}</span>
              </div>
            ))}
          </div>

          <button
            className="btn btn-primary btn-lg btn-block"
            onClick={payNetbank}
            disabled={!bank}
            style={{ marginTop: 16, opacity: bank ? 1 : 0.5 }}
          >
            {bank ? `Pay ₹${amount.toLocaleString("en-IN")} via ${bank} →` : "Select a bank to continue"}
          </button>
        </div>
      </div>
    </div>
  );

  return null;
}

export default PaymentModal;
