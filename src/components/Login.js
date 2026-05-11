import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const login = () => {
    if (!email || !password) {
      setResult({ success: false, error: "Please enter email and password." });
      return;
    }
    setLoading(true);
    setResult(null);

    fetch("https://railbook-backend.onrender.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
        .then(res => {
          if (!res.ok) throw new Error();
          return res.json();
        })
        .then(data => {
          // Token + userId + name sab save karo
          localStorage.setItem("token", data.token);
          localStorage.setItem("userId", data.userId);
          localStorage.setItem("userName", data.name);
          setResult({ success: true });
          setLoading(false);
          setTimeout(() => navigate("/"), 1000);
        })
        .catch(() => {
          setResult({ success: false, error: "Invalid credentials. Please try again." });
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
            }}>🚆</div>
            <h2 style={{ fontWeight: 800, fontSize: 26, color: "#1e293b", letterSpacing: -0.5 }}>Welcome back</h2>
            <p style={{ color: "#64748b", fontSize: 14, marginTop: 6 }}>Sign in to your RailBook account</p>
          </div>

          <div className="card">
            <div className="card-body">
              {result?.success && (
                  <div className="alert alert-success fade-in" style={{ marginBottom: 20 }}>
                    ✅ Login successful! Redirecting…
                  </div>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div className="field">
                  <label>Email Address</label>
                  <input
                      type="email" placeholder="you@example.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && login()}
                  />
                </div>

                <div className="field">
                  <label>Password</label>
                  <div style={{ position: "relative" }}>
                    <input
                        type={showPass ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && login()}
                        style={{ width: "100%", paddingRight: 44 }}
                    />
                    <button onClick={() => setShowPass(!showPass)} style={{
                      position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                      background: "none", border: "none", cursor: "pointer", fontSize: 16, color: "#94a3b8",
                    }}>
                      {showPass ? "🙈" : "👁"}
                    </button>
                  </div>
                </div>

                {result && !result.success && (
                    <div className="alert alert-error fade-in">❌ {result.error}</div>
                )}

                <button
                    className="btn btn-primary btn-lg btn-block"
                    onClick={login}
                    disabled={loading}
                >
                  {loading ? <><span className="spinner" style={{ width: 18, height: 18 }} /> Signing in…</> : "Sign In →"}
                </button>
              </div>

              <div className="divider" />
              <p style={{ textAlign: "center", fontSize: 14, color: "#64748b" }}>
                Don't have an account?{" "}
                <Link to="/register" style={{ color: "#16a34a", fontWeight: 700, textDecoration: "none" }}>
                  Create one
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
  );
}

export default Login;