import React from "react";

function Footer() {
  const cols = [
    { title: "Book", links: ["IRCTC Tickets", "PNR Status", "Train Schedule", "Running Status"] },
    { title: "Features", links: ["Free Cancellation", "Instant Refund", "Live Train Status", "UPI Payment"] },
    { title: "About", links: ["Contact Us", "Privacy Policy", "Terms & Conditions", "Alliances"] },
    { title: "Apps", links: ["RailBook Android", "RailBook iOS", "ixigo", "abhibus"] },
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
        <div style={{ background: "#fff", borderTop: "1px solid #e2e8f0", padding: "48px 16px 48px" }}>
          <div style={{ maxWidth: 1060, margin: "0 auto" }}>
            <h2 style={{ fontWeight: 800, fontSize: "clamp(20px,3vw,26px)", color: "#1e293b", marginBottom: 8 }}>
              Why Book Train Ticket on RailBook?
            </h2>
            <p style={{ color: "#64748b", fontSize: 15, marginBottom: 36 }}>
              India's most trusted IRCTC authorised train booking platform
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
              {features.map((f, i) => (
                  <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div style={{
                      width: 48, height: 48, borderRadius: 14, flexShrink: 0,
                      background: "#f0fdf4", border: "1px solid #bbf7d0",
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
                    }}>{f.icon}</div>
                    <div>
                      <h4 style={{ fontWeight: 800, fontSize: 15, color: "#1e293b", margin: "0 0 4px" }}>{f.title}</h4>
                      <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── EXPLORE SECTION ── */}
        <div style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0", padding: "40px 16px" }}>
          <div style={{ maxWidth: 1060, margin: "0 auto" }}>
            <h2 style={{ fontWeight: 800, fontSize: "clamp(18px,3vw,22px)", color: "#1e293b", marginBottom: 24 }}>
              Explore more with RailBook
            </h2>
            <div style={{
              background: "#fff", borderRadius: 16, border: "1px solid #e2e8f0",
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)", /* 2 columns on mobile */
              overflow: "hidden",
            }}>
              {quickLinks.map((q, i) => (
                  <div key={i} style={{
                    display: "flex", flexDirection: "column", alignItems: "center",
                    padding: "24px 16px",
                    borderRight: i % 2 === 0 ? "1px solid #e2e8f0" : "none",
                    borderBottom: i < 2 ? "1px solid #e2e8f0" : "none",
                    cursor: "pointer", transition: "background 0.2s",
                  }}
                       onMouseEnter={e => e.currentTarget.style.background = "#f0fdf4"}
                       onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                  >
                    <div style={{
                      width: 52, height: 52, borderRadius: "50%",
                      background: "#f0fdf4", border: "1px solid #bbf7d0",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 24, marginBottom: 10,
                    }}>{q.icon}</div>
                    <span style={{ fontWeight: 700, fontSize: 14, color: "#1e293b", textAlign: "center" }}>{q.label}</span>
                  </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── FOOTER ── */}
        <footer style={{ background: "#0f172a", color: "#94a3b8", padding: "40px 16px 28px" }}>
          <div style={{ maxWidth: 1060, margin: "0 auto" }}>

            {/* Brand + Links grid - stacks on mobile */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr",  /* mobile: single column */
              gap: 32,
            }}>
              {/* Brand */}
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: "linear-gradient(135deg, #22c55e, #15803d)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
                  }}>🚆</div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 16, color: "#fff" }}>RailBook</div>
                    <div style={{ fontSize: 10, color: "#4ade80", fontWeight: 600 }}>IRCTC Authorised Partner</div>
                  </div>
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.7, color: "#64748b", margin: "0 0 16px" }}>
                  RailBook is an official IRCTC authorised partner to book train tickets and railway enquiry.
                </p>
                <div style={{ display: "flex", gap: 10 }}>
                  {["📸", "📘", "🐦"].map((icon, i) => (
                      <div key={i} style={{
                        width: 34, height: 34, borderRadius: "50%",
                        background: "#1e293b", display: "flex",
                        alignItems: "center", justifyContent: "center",
                        fontSize: 15, cursor: "pointer",
                      }}>{icon}</div>
                  ))}
                </div>
              </div>

              {/* Links - 2x2 grid on mobile, 4 cols on desktop */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 24,
              }}>
                {cols.map(col => (
                    <div key={col.title}>
                      <h5 style={{ color: "#fff", fontWeight: 800, fontSize: 12, textTransform: "uppercase", letterSpacing: 0.8, margin: "0 0 12px" }}>
                        {col.title}
                      </h5>
                      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                        {col.links.map(link => (
                            <li key={link}>
                              <a href="#" style={{ color: "#64748b", textDecoration: "none", fontSize: 13, fontWeight: 500 }}
                                 onMouseEnter={e => e.target.style.color = "#4ade80"}
                                 onMouseLeave={e => e.target.style.color = "#64748b"}
                              >{link}</a>
                            </li>
                        ))}
                      </ul>
                    </div>
                ))}
              </div>
            </div>

            <div style={{ height: 1, background: "#1e293b", margin: "32px 0 20px" }} />

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <p style={{ fontSize: 12, margin: 0, color: "#64748b" }}>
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