import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  const cols = [
    {
      title: "Book",
      links: ["IRCTC Tickets", "PNR Status", "Train Schedule", "Running Status"],
    },
    {
      title: "Features",
      links: ["Free Cancellation", "Instant Refund", "Live Train Status", "UPI Payment"],
    },
    {
      title: "About",
      links: ["Contact Us", "Privacy Policy", "Terms & Conditions", "Alliances"],
    },
    {
      title: "Apps",
      links: ["RailBook Android", "RailBook iOS", "ixigo", "abhibus"],
    },
  ];

  const features = [
    { icon: "🎫", title: "Get Confirmed Train Tickets", desc: "Same train alternates & prediction feature to increase your chances of getting confirmed tickets." },
    { icon: "🔒", title: "UPI Enabled Secured Payment", desc: "Payment is highly secured. Easy UPI, GPay, PhonePe and other multiple payment modes available." },
    { icon: "🆓", title: "Free Cancellation on Train Tickets", desc: "Get a full refund on train tickets by opting our free cancellation feature." },
    { icon: "🎧", title: "Train Booking & Enquiry Support", desc: "24×7 customer support for any train enquiry & booking related queries." },
    { icon: "⚡", title: "Instant Refund & Cancellation", desc: "Get an instant refund and book your next train ticket easily." },
    { icon: "📡", title: "Live Train Status Tracking", desc: "Real-time train status & notification of your train tickets on the go." },
  ];

  const quickLinks = [
    { icon: "🚆", label: "IRCTC Tickets" },
    { icon: "📋", label: "PNR Status" },
    { icon: "📍", label: "Running Status" },
    { icon: "🗓", label: "Train Schedule" },
  ];

  return (
    <>
      {/* ── WHY BOOK SECTION ── */}
      <div style={{ background: "#fff", borderTop: "1px solid #e2e8f0", padding: "60px 20px 56px" }}>
        <div style={{ maxWidth: 1060, margin: "0 auto" }}>
          <h2 style={{ fontWeight: 800, fontSize: 26, color: "#1e293b", marginBottom: 8 }}>
            Why Book Train Ticket on RailBook?
          </h2>
          <p style={{ color: "#64748b", fontSize: 15, marginBottom: 40 }}>
            India's most trusted IRCTC authorised train booking platform
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 28,
          }}>
            {features.map((f, i) => (
              <div key={i} style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                  background: "#f0fdf4", border: "1px solid #bbf7d0",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 24,
                }}>
                  {f.icon}
                </div>
                <div>
                  <h4 style={{ fontWeight: 800, fontSize: 15, color: "#1e293b", margin: "0 0 6px" }}>{f.title}</h4>
                  <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── EXPLORE SECTION ── */}
      <div style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0", padding: "48px 20px" }}>
        <div style={{ maxWidth: 1060, margin: "0 auto" }}>
          <h2 style={{ fontWeight: 800, fontSize: 22, color: "#1e293b", marginBottom: 28 }}>
            Explore more with RailBook
          </h2>
          <div style={{
            background: "#fff",
            borderRadius: 16,
            border: "1px solid #e2e8f0",
            display: "flex",
            flexWrap: "wrap",
            overflow: "hidden",
          }}>
            {quickLinks.map((q, i) => (
              <div key={i} style={{
                flex: "1 1 160px",
                display: "flex", flexDirection: "column", alignItems: "center",
                padding: "28px 20px",
                borderRight: i < quickLinks.length - 1 ? "1px solid #e2e8f0" : "none",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.background = "#f0fdf4"}
                onMouseLeave={e => e.currentTarget.style.background = "#fff"}
              >
                <div style={{
                  width: 56, height: 56, borderRadius: "50%",
                  background: "#f0fdf4", border: "1px solid #bbf7d0",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 26, marginBottom: 12,
                }}>{q.icon}</div>
                <span style={{ fontWeight: 700, fontSize: 14, color: "#1e293b", textAlign: "center" }}>{q.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{
        background: "#0f172a",
        color: "#94a3b8",
        padding: "52px 20px 32px",
      }}>
        <div style={{ maxWidth: 1060, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "240px repeat(4, 1fr)", gap: 32, flexWrap: "wrap" }}>
            {/* Brand */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: "linear-gradient(135deg, #22c55e, #15803d)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18,
                }}>🚆</div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 16, color: "#fff" }}>RailBook</div>
                  <div style={{ fontSize: 10, color: "#4ade80", marginTop: -1, fontWeight: 600 }}>IRCTC Authorised Partner</div>
                </div>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.7, color: "#64748b", margin: "0 0 20px" }}>
                RailBook is an official IRCTC authorised partner to book train tickets and railway enquiry.
              </p>
              <div style={{ display: "flex", gap: 10 }}>
                {["📸", "📘", "🐦"].map((icon, i) => (
                  <div key={i} style={{
                    width: 36, height: 36, borderRadius: "50%",
                    background: "#1e293b", display: "flex",
                    alignItems: "center", justifyContent: "center",
                    fontSize: 16, cursor: "pointer",
                    transition: "background 0.2s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = "#334155"}
                    onMouseLeave={e => e.currentTarget.style.background = "#1e293b"}
                  >{icon}</div>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {cols.map(col => (
              <div key={col.title}>
                <h5 style={{ color: "#fff", fontWeight: 800, fontSize: 13, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 16, margin: "0 0 16px" }}>
                  {col.title}
                </h5>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" style={{
                        color: "#64748b", textDecoration: "none",
                        fontSize: 13, fontWeight: 500,
                        transition: "color 0.2s",
                      }}
                        onMouseEnter={e => e.target.style.color = "#4ade80"}
                        onMouseLeave={e => e.target.style.color = "#64748b"}
                      >{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ height: 1, background: "#1e293b", margin: "40px 0 24px" }} />

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <p style={{ fontSize: 13, margin: 0 }}>
              © 2026 RailBook Technologies Pvt. Ltd. All Rights Reserved.
            </p>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["UPI", "GPay", "PhonePe", "Paytm", "Cards", "NetBanking"].map(m => (
                <span key={m} style={{
                  fontSize: 11, fontWeight: 700, padding: "3px 10px",
                  background: "#1e293b", color: "#64748b",
                  borderRadius: 6, border: "1px solid #334155",
                }}>{m}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
