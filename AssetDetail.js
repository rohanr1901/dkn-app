// src/pages/AssetDetails.js
import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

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
  validated: "rgba(34,197,94,0.18)",
  pending: "rgba(59,130,246,0.18)"
};

const MOCK_ASSETS = [
  {
    id: 1,
    title: "Project onboarding template",
    type: "Template",
    status: "Validated",
    owner: "Alex (creator)",
    rating: 4.7,
    project: "Digital Knowledge Network prototype",
    tags: ["onboarding", "new starters", "template"],
    updated: "3 days ago",
    description:
      "Standardised onboarding template to help new team members understand project context, ways of working, and key contacts.",
    usageNotes:
      "Use at the start of any new project or when onboarding new colleagues into an existing workstream.",
    fileName: "onboarding-template-v2.docx"
  },
  {
    id: 2,
    title: "Release checklist – web rollout",
    type: "Checklist",
    status: "Validated",
    owner: "Project Gamma team",
    rating: 4.9,
    project: "Web rollout",
    tags: ["release", "quality", "checklist"],
    updated: "5 days ago",
    description:
      "Checklist to make sure key quality, communication, and technical steps are completed before each release.",
    usageNotes:
      "Use before every production release; adapt for smaller patches as needed.",
    fileName: "release-checklist-web.pdf"
  },
  {
    id: 3,
    title: "Lessons learned – Alpha pilot",
    type: "Lessons learned",
    status: "Pending",
    owner: "Delivery squad",
    rating: 4.1,
    project: "Alpha pilot",
    tags: ["lessons", "risk", "handover"],
    updated: "Yesterday",
    description:
      "Summary of key successes, pain points, and recommendations from the Alpha pilot.",
    usageNotes:
      "Use when planning new pilots or scaling similar work; share with new teams starting comparable projects.",
    fileName: "lessons-alpha-notes.pdf"
  }
];

const wrapperStyle = {
  maxWidth: 1040,
  width: "100%",
  margin: "0 auto",
  padding: "2rem 1rem"
};

const layout = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 2.1fr) minmax(0, 1.3fr)",
  gap: "1.4rem"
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
  fontSize: "1.4rem",
  marginBottom: "0.3rem",
  color: COLORS.darkText
};

const subText = {
  fontSize: "0.85rem",
  color: COLORS.mutedText,
  marginBottom: "0.9rem"
};

const metaRow = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.5rem",
  alignItems: "center",
  marginBottom: "0.8rem"
};

const statusPill = (status) => ({
  padding: "0.15rem 0.7rem",
  borderRadius: 999,
  fontSize: "0.75rem",
  fontWeight: 600,
  backgroundColor: status === "Validated" ? COLORS.validated : COLORS.pending,
  color: status === "Validated" ? "#4ade80" : "#93c5fd"
});

const typePill = {
  padding: "0.12rem 0.6rem",
  borderRadius: 999,
  backgroundColor: COLORS.pillBg,
  border: "1px solid rgba(37,99,235,0.45)",
  fontSize: "0.72rem",
  color: COLORS.midText
};

const tagPill = {
  padding: "0.08rem 0.45rem",
  borderRadius: 999,
  backgroundColor: "#020617",
  border: "1px solid rgba(37,99,235,0.4)",
  fontSize: "0.7rem",
  color: COLORS.midText
};

const tagRow = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.35rem",
  marginTop: "0.3rem"
};

const sectionTitle = {
  fontFamily: "var(--font-heading)",
  fontSize: "1rem",
  marginTop: "1.1rem",
  marginBottom: "0.35rem",
  color: COLORS.darkText
};

const text = {
  fontSize: "0.9rem",
  color: COLORS.midText,
  lineHeight: 1.6
};

const sideHeading = {
  fontFamily: "var(--font-heading)",
  fontSize: "1.05rem",
  marginBottom: "0.5rem",
  color: COLORS.darkText
};

const sideLabel = {
  fontSize: "0.78rem",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: COLORS.mutedText,
  marginBottom: "0.2rem"
};

const sideValue = {
  fontSize: "0.9rem",
  color: COLORS.midText,
  marginBottom: "0.5rem"
};

const primaryButton = {
  padding: "0.55rem 1.2rem",
  borderRadius: 999,
  border: "none",
  backgroundColor: COLORS.accent,
  color: "#020617",
  fontSize: "0.9rem",
  fontWeight: 600,
  cursor: "pointer",
  boxShadow: "0 10px 24px rgba(15,23,42,0.9)"
};

const secondaryButton = {
  padding: "0.5rem 1.1rem",
  borderRadius: 999,
  border: "1px solid rgba(37,99,235,0.45)",
  backgroundColor: "#020617",
  color: COLORS.midText,
  fontSize: "0.85rem",
  fontWeight: 500,
  cursor: "pointer"
};

const buttonRow = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.6rem",
  marginTop: "0.4rem",
  marginBottom: "0.8rem"
};

export default function AssetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const assetId = Number(id);
  const asset = MOCK_ASSETS.find((a) => a.id === assetId);

  if (!asset) {
    return (
      <div
        style={{
          minHeight: "100vh",
          margin: 0,
          background: `linear-gradient(${COLORS.pageBgTop}, ${COLORS.pageBgBottom})`,
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <div style={{ ...cardStyle, maxWidth: 480 }}>
          <h1 style={heading}>Asset not found</h1>
          <p style={text}>
            This asset is not in the current prototype list. Try searching again
            from the dashboard.
          </p>
          <div style={{ marginTop: "1rem" }}>
            <Link to="/search" style={{ color: COLORS.accent, fontSize: "0.9rem" }}>
              ← Back to search
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
        <div style={{ marginBottom: "0.9rem", fontSize: "0.8rem" }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              border: "none",
              background: "transparent",
              color: COLORS.accent,
              cursor: "pointer",
              padding: 0
            }}
          >
            ← Back
          </button>
        </div>

        <div style={layout}>
          {/* LEFT: main content */}
          <div style={cardStyle}>
            <h1 style={heading}>{asset.title}</h1>
            <p style={subText}>
              Owned by {asset.owner} · Last updated {asset.updated}
            </p>

            <div style={metaRow}>
              <span style={statusPill(asset.status)}>{asset.status}</span>
              <span style={typePill}>{asset.type}</span>
              <span style={{ fontSize: "0.8rem", color: COLORS.mutedText }}>
                Rating: {asset.rating.toFixed(1)} ★
              </span>
            </div>

            <div>
              <div style={tagRow}>
                {asset.tags.map((tag) => (
                  <span key={tag} style={tagPill}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <h2 style={sectionTitle}>Overview</h2>
            <p style={text}>{asset.description}</p>

            <h2 style={sectionTitle}>When to use this asset</h2>
            <p style={text}>{asset.usageNotes}</p>
          </div>

          {/* RIGHT: actions and metadata */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={cardStyle}>
              <h2 style={sideHeading}>Quick actions</h2>
              <div style={buttonRow}>
                <button
                  type="button"
                  style={primaryButton}
                  onClick={() =>
                    alert("Download is simulated in this prototype.")
                  }
                >
                  Download asset
                </button>
                <button
                  type="button"
                  style={secondaryButton}
                  onClick={() =>
                    alert("Feedback form is simulated in this prototype.")
                  }
                >
                  Give feedback
                </button>
              </div>
              <div style={{ fontSize: "0.8rem", color: COLORS.mutedText }}>
                In a full build, these buttons would open the file or a feedback
                form; here they demonstrate the intended interaction.
              </div>
            </div>

            <div style={cardStyle}>
              <h2 style={sideHeading}>Asset details</h2>

              <div>
                <div style={sideLabel}>Project</div>
                <div style={sideValue}>{asset.project}</div>

                <div style={sideLabel}>File name</div>
                <div style={sideValue}>{asset.fileName}</div>

                <div style={sideLabel}>Type</div>
                <div style={sideValue}>{asset.type}</div>

                <div style={sideLabel}>Status</div>
                <div style={sideValue}>{asset.status}</div>
              </div>
            </div>

            <div style={cardStyle}>
              <h2 style={sideHeading}>Next steps</h2>
              <p style={text}>
                Share this asset with your team, add it to a project space, or
                ask a champion to review similar assets for consistency.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
