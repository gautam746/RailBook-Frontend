import React, { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const register = () => {
    if (!name || !email || !password) {
      setResult({ success: false, error: "All fields are required." });
      return;
    }
    setLoading(true);
    setResult(null);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    fetch("https://railbook-backend.onrender.com/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
      signal: controller.signal,
    })
        .then(res => {
          clearTimeout(timeout);
          if (!res.ok) throw new Error("server_error");
          return res.json();
        })
        .then(() => {
          setResult({ success: true });
          setLoading(false);
          setName(""); setEmail(""); setPassword("");
        })
        .catch(err => {
          clearTimeout(timeout);
          if (err.name === "AbortError") {
            setResult({ success: false, error: "⏳ Server waking up, 30 sec baad dobara try karo." });
          } else {
            setResult({ success: false, error: "Registration failed. Email already in use ho sakta hai." });
          }
          setLoading(false);
        });
  };

  return (
      <div style={{ minHeight: "calc(100vh - 64px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
        <div className="fade-in" style={{ width: "100%", maxWidth: 420 }}>

          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{
              width: 64, height: 64,
              background: "linear-gradient(135deg, #22c55e, #15803d)",
              borderRadius: 18, margin: "0 auto 16px",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 30, boxShadow: "0 8px 24px rgba(34,197,94,0.3)",
            }}>✨</div>
            <h2 style={{ fontWeight: 800, fontSize: 26, color: "#1e293b", letterSpacing: -0.5 }}>Create account</h2>
            <p style={{ color: "#64748b", fontSize: 14, marginTop: 6 }}>Start booking train tickets today</p>
          </div>

          <div className="card">
            <div className="card-body">
              {result?.success && (
                  <div className="alert alert-success fade-in" style={{ marginBottom: 20 }}>
                    ✅ Account created! <Link to="/login" style={{ color: "#15803d", fontWeight: 700 }}>Sign in now →</Link>
                  </div>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div className="field">
                  <label>Full Name</label>
                  <input placeholder="Rahul Sharma" value={name} onChange={e => setName(e.target.value)} />
                </div>
                <div className="field">
                  <label>Email Address</label>
                  <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <div className="field">
                  <label>Password</label>
                  <input type="password" placeholder="Min. 8 characters" value={password} onChange={e => setPassword(e.target.value)} />
                </div>

                {result && !result.success && (
                    <div className="alert alert-error fade-in">❌ {result.error}</div>
                )}

                <button className="btn btn-primary btn-lg btn-block" onClick={register} disabled={loading}>
                  {loading ? <><span className="spinner" style={{ width: 18, height: 18 }} /> Creating account…</> : "Create Account →"}
                </button>
              </div>

              <div className="divider" />
              <p style={{ textAlign: "center", fontSize: 14, color: "#64748b" }}>
                Already have an account?{" "}
                <Link to="/login" style={{ color: "#16a34a", fontWeight: 700, textDecoration: "none" }}>Sign in</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
  );
}

export default Register;