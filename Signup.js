// src/pages/Signup.js
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signup } from "../api/authApi";

const COLORS = {
  bgTop: "#020617",
  bgBottom: "#020617",
  cardBg: "#020617",
  text: "#e5e7eb",
  muted: "#9ca3af",
  accent: "#60a5fa"
};

export default function Signup() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("creator");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    try {
      const user = signup(name, role);
      setMsg(`Account created for ${user.name} (${user.role}).`);
      setTimeout(() => navigate("/"), 800);
    } catch (err) {
      setMsg(err.message);
    }
  }

  const wrapper = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: `radial-gradient(circle at 100% 0%, #1f2937 0, ${COLORS.bgTop} 45%, ${COLORS.bgBottom} 100%)`,
    padding: "1.5rem"
  };

  const card = {
    width: "100%",
    maxWidth: 460,
    backgroundColor: COLORS.cardBg,
    borderRadius: 18,
    padding: "2rem 1.8rem",
    border: "1px solid rgba(37,99,235,0.5)",
    boxShadow: "0 22px 48px rgba(15,23,42,0.9)",
    boxSizing: "border-box"
  };

  const heading = {
    fontFamily: "var(--font-heading)",
    fontSize: "1.7rem",
    margin: 0,
    marginBottom: "0.4rem",
    color: COLORS.text
  };

  const sub = {
    fontSize: "0.9rem",
    color: COLORS.muted,
    marginBottom: "1.5rem"
  };

  const label = {
    display: "block",
    fontSize: "0.8rem",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: COLORS.muted,
    marginBottom: "0.3rem"
  };

  const input = {
    width: "100%",
    padding: "0.6rem 0.75rem",
    borderRadius: 10,
    border: "1px solid rgba(37,99,235,0.5)",
    backgroundColor: "#020617",
    color: COLORS.text,
    fontSize: "0.95rem",
    marginBottom: "1rem",
    outline: "none"
  };

  const button = {
    width: "100%",
    padding: "0.75rem 0.8rem",
    borderRadius: 999,
    border: "none",
    background:
      "linear-gradient(135deg, #2563eb 0%, #4f46e5 55%, #7c3aed 100%)",
    color: "#f9fafb",
    fontWeight: 600,
    fontSize: "0.95rem",
    cursor: "pointer",
    boxShadow: "0 10px 22px rgba(37,99,235,0.45)"
  };

  const msgStyle = {
    marginTop: "0.7rem",
    fontSize: "0.8rem",
    color: msg && msg.toLowerCase().includes("error") ? "#f97373" : "#4ade80"
  };

  const footer = {
    marginTop: "1.2rem",
    fontSize: "0.8rem",
    color: COLORS.muted,
    textAlign: "center"
  };

  const link = {
    color: COLORS.accent,
    fontWeight: 500,
    textDecoration: "none"
  };

  return (
    <div style={wrapper}>
      <div style={card}>
        <h1 style={heading}>Create your account</h1>
        <p style={sub}>
          Choose your role so the Digital Knowledge Network can guide you to the
          right tasks.
        </p>

        <form onSubmit={handleSubmit} autoComplete="off">
          <label>
            <span style={label}>Your name</span>
            <input
              style={input}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </label>

          <label>
            <span style={label}>Role</span>
            <select
              style={input}
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="creator">Knowledge Creator</option>
              <option value="champion">Knowledge Champion</option>
              <option value="consumer">Knowledge Consumer</option>
            </select>
          </label>

          <button type="submit" style={button}>
            Sign up
          </button>
        </form>

        {msg && <p style={msgStyle}>{msg}</p>}

        <p style={footer}>
          Already registered?{" "}
          <Link to="/login" style={link}>
            Go to login
          </Link>
        </p>
      </div>
    </div>
  );
}
