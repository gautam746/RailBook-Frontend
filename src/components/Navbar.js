import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));
  const userName = localStorage.getItem("userName");

  const logout = () => {
    localStorage.clear();
    setLoggedIn(false);
    window.location.href = "/login";
  };

  const navLinks = [
    { path: "/",         label: "Search Trains", icon: "🔍" },
    { path: "/pnr",      label: "PNR Status",    icon: "📋" },
    { path: "/bookings", label: "My Bookings",   icon: "🎫" },
  ];

  return (
      <nav style={{
        background: "#fff",
        borderBottom: "1px solid #e2e8f0",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{
          maxWidth: 1060, margin: "0 auto",
          padding: "0 20px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: 64,
        }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 38, height: 38,
              background: "linear-gradient(135deg, #22c55e, #15803d)",
              borderRadius: 10,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, boxShadow: "0 4px 12px rgba(34,197,94,0.3)",
            }}>🚆</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 17, color: "#15803d", letterSpacing: -0.5 }}>RailBook</div>
              <div style={{ fontSize: 10, color: "#94a3b8", marginTop: -1, fontWeight: 600 }}>IRCTC Authorised Partner</div>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            {navLinks.map(({ path, label, icon }) => {
              const active = location.pathname === path;
              return (
                  <Link key={path} to={path} style={{
                    textDecoration: "none",
                    padding: "8px 14px",
                    borderRadius: 8,
                    fontSize: 13, fontWeight: 700,
                    color: active ? "#15803d" : "#475569",
                    background: active ? "#f0fdf4" : "transparent",
                    display: "flex", alignItems: "center", gap: 6,
                    transition: "all 0.2s",
                  }}
                        onMouseEnter={e => { if (!active) { e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.color = "#334155"; } }}
                        onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#475569"; } }}
                  >
                    <span>{icon}</span> {label}
                    {active && <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#22c55e", marginLeft: 2 }} />}
                  </Link>
              );
            })}

            <div style={{ width: 1, height: 24, background: "#e2e8f0", margin: "0 6px" }} />

            {/* Login / Logout */}
            {loggedIn ? (
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#475569" }}>
                👤 {userName || "User"}
              </span>
                  <button onClick={logout} style={{
                    padding: "8px 18px", borderRadius: 8,
                    border: "1.5px solid #e2e8f0",
                    background: "#fff", color: "#dc2626",
                    fontSize: 13, fontWeight: 700,
                    cursor: "pointer", fontFamily: "inherit",
                    transition: "all 0.2s",
                  }}
                          onMouseEnter={e => { e.currentTarget.style.background = "#fef2f2"; e.currentTarget.style.borderColor = "#fca5a5"; }}
                          onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = "#e2e8f0"; }}
                  >
                    Logout
                  </button>
                </div>
            ) : (
                <Link to="/login" style={{
                  textDecoration: "none",
                  padding: "8px 18px",
                  borderRadius: 8,
                  fontSize: 13, fontWeight: 700,
                  color: "#fff",
                  background: "linear-gradient(135deg, #22c55e, #15803d)",
                  display: "flex", alignItems: "center", gap: 6,
                  boxShadow: "0 2px 10px rgba(34,197,94,0.3)",
                }}>
                  👤 Login
                </Link>
            )}
          </div>
        </div>
      </nav>
  );
}

export default Navbar;