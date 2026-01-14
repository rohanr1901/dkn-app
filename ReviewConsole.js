// src/pages/ReviewConsole.js
import React, { useState } from "react";
import { Link } from "react-router-dom";

const COLORS = {
  pageBgTop: "#020617",
  pageBgBottom: "#020617",
  cardBg: "#020617",
  darkText: "#e5e7eb",
  midText: "#cbd5f5",
  mutedText: "#9ca3af",
  statCardBg: "#0b1120",
  accent: "#60a5fa",
  accentSoft: "#93c5fd",
  pillBg: "#111827",
  validated: "rgba(34,197,94,0.15)",
  pending: "rgba(59,130,246,0.18)",
  rejected: "rgba(248,113,113,0.18)"
};

const wrapperStyle = {
  maxWidth: 1040,
  width: "100%",
  margin: "0 auto",
  padding: "2rem 1rem"
};

const cardStyle = {
  backgroundColor: COLORS.cardBg,
  borderRadius: 18,
  padding: "1.6rem 1.7rem",
  boxShadow: "0 20px 45px rgba(15,23,42,0.9)",
  border: "1px solid rgba(37,99,235,0.45)",
  boxSizing: "border-box"
};

const heading = {
  fontFamily: "var(--font-heading)",
  fontSize: "1.5rem",
  marginBottom: "0.3rem",
  color: COLORS.darkText
};

const subText = {
  fontSize: "0.9rem",
  color: COLORS.mutedText,
  marginBottom: "1.1rem"
};

const filterRow = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.4rem",
  marginBottom: "0.9rem"
};

const filterChip = (active) => ({
  padding: "0.25rem 0.7rem",
  borderRadius: 999,
  border: active
    ? "1px solid rgba(96,165,250,0.9)"
    : "1px solid rgba(51,65,85,0.8)",
  backgroundColor: active ? "#020617" : "#020617",
  color: active ? COLORS.accentSoft : COLORS.mutedText,
  fontSize: "0.78rem",
  cursor: "pointer",
  boxShadow: active ? "0 6px 14px rgba(15,23,42,0.8)" : "none"
});

const listStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "0.7rem"
};

const rowCard = {
  backgroundColor: "#020617",
  borderRadius: 14,
  padding: "0.8rem 0.9rem",
  border: "1px solid rgba(30,64,175,0.7)",
  display: "grid",
  gridTemplateColumns: "minmax(0, 2.5fr) minmax(0, 1.5fr) minmax(0, 1.1fr)",
  gap: "0.8rem",
  alignItems: "center",
  boxShadow: "0 12px 26px rgba(15,23,42,0.9)"
};

const titleLink = {
  fontSize: "0.96rem",
  fontWeight: 600,
  color: COLORS.darkText,
  textDecoration: "none"
};

const smallMeta = {
  fontSize: "0.8rem",
  color: COLORS.mutedText
};

const statusPill = (status) => {
  let bg = COLORS.pending;
  let color = COLORS.accentSoft;
  if (status === "Validated") {
    bg = COLORS.validated;
    color = "#4ade80";
  } else if (status === "Rejected") {
    bg = COLORS.rejected;
    color = "#f97373";
  }
  return {
    padding: "0.15rem 0.7rem",
    borderRadius: 999,
    fontSize: "0.75rem",
    fontWeight: 600,
    backgroundColor: bg,
    color
  };
};

const buttonRow = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.4rem",
  justifyContent: "flex-end"
};

const approveBtn = {
  padding: "0.4rem 0.9rem",
  borderRadius: 999,
  border: "none",
  backgroundColor: "#22c55e",
  color: "#020617",
  fontSize: "0.8rem",
  fontWeight: 600,
  cursor: "pointer"
};

const rejectBtn = {
  padding: "0.38rem 0.85rem",
  borderRadius: 999,
  border: "1px solid rgba(248,113,113,0.8)",
  backgroundColor: "#020617",
  color: "#fca5a5",
  fontSize: "0.8rem",
  fontWeight: 600,
  cursor: "pointer"
};

export default function ReviewConsole() {
  const [filter, setFilter] = useState("Pending");
  const [items, setItems] = useState([
    {
      id: 3,
      title: "Lessons learned – Alpha pilot",
      type: "Lessons learned",
      creator: "Delivery squad",
      submitted: "Yesterday",
      status: "Pending"
    },
    {
      id: 5,
      title: "Stakeholder mapping template",
      type: "Template",
      creator: "UX practice",
      submitted: "2 days ago",
      status: "Pending"
    },
    {
      id: 6,
      title: "Risk register – sample",
      type: "Template",
      creator: "PMO",
      submitted: "4 days ago",
      status: "Validated"
    },
    {
      id: 7,
      title: "Deprecated release checklist",
      type: "Checklist",
      creator: "Legacy project team",
      submitted: "Last week",
      status: "Rejected"
    }
  ]);

  function changeStatus(id, nextStatus) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      )
    );
  }

  const filteredItems = items.filter((item) => {
    if (filter === "All") return true;
    if (filter === "Pending") return item.status === "Pending";
    if (filter === "Validated") return item.status === "Validated";
    if (filter === "Rejected") return item.status === "Rejected";
    return true;
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        margin: 0,
        background: `linear-gradient(${COLORS.pageBgTop}, ${COLORS.pageBgBottom})`,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start"
      }}
    >
      <div style={wrapperStyle}>
        <div style={cardStyle}>
          <h1 style={heading}>Review console</h1>
          <p style={subText}>
            View assets submitted by creators and decide whether to validate,
            request changes, or reject them.
          </p>

          <div style={filterRow}>
            {["All", "Pending", "Validated", "Rejected"].map((label) => (
              <button
                key={label}
                type="button"
                style={filterChip(filter === label)}
                onClick={() => setFilter(label)}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            style={{
              fontSize: "0.82rem",
              color: COLORS.mutedText,
              marginBottom: "0.6rem"
            }}
          >
            Showing {filteredItems.length} of {items.length} assets
          </div>

          <div style={listStyle}>
            {filteredItems.map((item) => (
              <div key={item.id} style={rowCard}>
                <div>
                  <Link to={`/assets/${item.id}`} style={titleLink}>
                    {item.title}
                  </Link>
                  <div style={smallMeta}>
                    Submitted by {item.creator} · {item.submitted}
                  </div>
                </div>

                <div>
                  <div style={smallMeta}>Type</div>
                  <div
                    style={{
                      fontSize: "0.88rem",
                      color: COLORS.midText,
                      marginBottom: "0.4rem"
                    }}
                  >
                    {item.type}
                  </div>
                  <span style={statusPill(item.status)}>{item.status}</span>
                </div>

                <div style={buttonRow}>
                  <button
                    type="button"
                    style={approveBtn}
                    onClick={() => changeStatus(item.id, "Validated")}
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    style={rejectBtn}
                    onClick={() => changeStatus(item.id, "Rejected")}
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}

            {filteredItems.length === 0 && (
              <div
                style={{
                  fontSize: "0.85rem",
                  color: COLORS.mutedText,
                  marginTop: "0.5rem"
                }}
              >
                Nothing to review in this category right now.
              </div>
            )}
          </div>

          <div
            style={{
              marginTop: "1.4rem",
              fontSize: "0.8rem",
              color: COLORS.mutedText
            }}
          >
            <Link to="/" style={{ color: COLORS.accent }}>
              ← Back to dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
