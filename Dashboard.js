// src/pages/Dashboard.js
import React from "react";
import { Link } from "react-router-dom";
import { getCurrentUser } from "../api/authApi";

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
  pillBg: "#111827"
};

const wrapperStyle = {
  maxWidth: 1040,
  width: "100%",
  margin: "0 auto",
  padding: "2rem 1rem"
};

const gridLayout = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 2.1fr) minmax(0, 1.2fr)",
  gap: "1.5rem"
};

const cardStyle = {
  backgroundColor: COLORS.cardBg,
  borderRadius: 18,
  padding: "1.6rem 1.7rem",
  boxShadow: "0 20px 45px rgba(15,23,42,0.9)",
  border: "1px solid rgba(37,99,235,0.35)",
  boxSizing: "border-box"
};

const pageHeading = {
  fontFamily: "var(--font-heading)",
  fontSize: "1.7rem",
  marginBottom: "0.4rem",
  color: COLORS.darkText
};

const bodyText = {
  fontSize: "0.95rem",
  color: COLORS.mutedText,
  lineHeight: 1.5
};

const actionSectionHeading = {
  fontSize: "0.85rem",
  fontWeight: 600,
  color: COLORS.midText,
  marginTop: "0.6rem",
  marginBottom: "0.25rem"
};

const actionSectionText = {
  fontSize: "0.82rem",
  color: COLORS.mutedText,
  marginBottom: "0.3rem"
};

const actionButtonsRow = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.5rem",
  marginTop: "0.3rem",
  marginBottom: "0.4rem"
};

const primaryActionButton = {
  color: COLORS.accent,
  fontWeight: 600,
  fontSize: "0.9rem",
  textDecoration: "none",
  padding: "0.45rem 0.9rem",
  borderRadius: 999,
  border: "1px solid rgba(37,99,235,0.55)",
  backgroundColor: "#020617",
  boxShadow: "0 6px 14px rgba(15,23,42,0.8)"
};

const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
  gap: "1rem",
  marginTop: "1.3rem"
};

const statCard = {
  backgroundColor: COLORS.statCardBg,
  borderRadius: 16,
  padding: "1rem 1.1rem 0.95rem",
  boxShadow: "0 12px 26px rgba(15,23,42,0.9)",
  color: COLORS.darkText,
  border: "1px solid rgba(37,99,235,0.4)"
};

const statLabel = {
  fontSize: "0.72rem",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  opacity: 0.78
};

const statNumber = {
  fontSize: "1.4rem",
  fontWeight: 650,
  marginTop: "0.35rem",
  marginBottom: "0.15rem"
};

const statHint = {
  fontSize: "0.8rem",
  color: COLORS.accentSoft
};

const activityWrapper = {
  marginTop: "1.6rem"
};

const smallHeading = {
  fontSize: "0.85rem",
  color: COLORS.midText,
  marginBottom: "0.15rem",
  fontWeight: 600
};

const activityHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "baseline"
};

const activityBars = {
  display: "flex",
  alignItems: "flex-end",
  gap: "0.4rem",
  height: 90,
  marginTop: "0.4rem"
};

const barBase = {
  flex: 1,
  borderRadius: 6,
  background:
    "linear-gradient(to top, rgba(96,165,250,0.8), rgba(15,23,42,0.2))",
  border: "1px solid rgba(37,99,235,0.5)"
};

const donutWrapper = {
  display: "flex",
  alignItems: "center",
  gap: "1rem",
  marginTop: "1.0rem"
};

const donut = {
  width: 80,
  height: 80,
  borderRadius: "50%",
  background: `conic-gradient(
    rgba(96,165,250,0.95) 0 72%,
    rgba(15,23,42,0.8) 72% 100%
  )`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

const donutInner = {
  width: 46,
  height: 46,
  borderRadius: "50%",
  backgroundColor: "#020617",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "0.85rem",
  fontWeight: 650,
  color: COLORS.darkText
};

const updatesTitle = {
  fontFamily: "var(--font-heading)",
  fontSize: "1.05rem",
  marginTop: "1.6rem",
  marginBottom: "0.4rem",
  color: COLORS.darkText
};

const updatesList = {
  listStyle: "none",
  paddingLeft: 0,
  fontSize: "0.85rem",
  color: COLORS.mutedText,
  lineHeight: 1.6,
  marginTop: "0.3rem"
};

const rightColumn = {
  display: "flex",
  flexDirection: "column",
  gap: "1rem"
};

const sideCardTitle = {
  fontFamily: "var(--font-heading)",
  fontSize: "1.05rem",
  marginBottom: "0.4rem",
  color: COLORS.darkText
};

const pill = {
  display: "inline-block",
  padding: "0.15rem 0.6rem",
  borderRadius: 999,
  backgroundColor: COLORS.pillBg,
  border: "1px solid rgba(37,99,235,0.4)",
  fontSize: "0.72rem",
  color: COLORS.midText,
  marginBottom: "0.55rem"
};

const folderStrip = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
  gap: "0.8rem"
};

const folderCard = {
  backgroundColor: COLORS.statCardBg,
  borderRadius: 14,
  padding: "0.8rem 0.9rem",
  border: "1px solid rgba(37,99,235,0.45)",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  minHeight: 74,
  color: COLORS.darkText,
  boxShadow: "0 10px 24px rgba(15,23,42,0.9)"
};

const folderName = {
  fontSize: "0.9rem",
  fontWeight: 600
};

const folderMeta = {
  fontSize: "0.8rem",
  opacity: 0.85
};

function formatRole(role) {
  if (!role) return "not set";
  if (role === "regional") return "regional user";
  return role;
}

export default function Dashboard() {
  const currentUser = getCurrentUser();
  const userName = currentUser?.name || "there";
  const userRole = currentUser?.role || null;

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
        <div style={gridLayout}>
          {/* LEFT COLUMN */}
          <div>
            <div style={cardStyle}>
              <h1 style={pageHeading}>Digital Knowledge Network</h1>
              <p style={bodyText}>
                One place to create, review, search, and reuse project knowledge
                across the organisation.
              </p>

              {/* personalised welcome */}
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.05rem",
                  marginTop: "0.9rem",
                  marginBottom: "0.4rem",
                  color: COLORS.darkText
                }}
              >
                Welcome, {userName}
                {userRole && ` · Role: ${formatRole(userRole)}`}
              </h3>

              <ul
                style={{
                  paddingLeft: "1.2rem",
                  fontSize: "0.9rem",
                  color: COLORS.mutedText,
                  marginBottom: "0.4rem"
                }}
              >
                {userRole === "creator" && (
                  <li>As a creator, your main job is to capture new assets.</li>
                )}
                {userRole === "champion" && (
                  <li>
                    As a champion, your main job is to review and validate
                    assets.
                  </li>
                )}
                {userRole === "consumer" && (
                  <li>
                    As a consumer, your main job is to find and reuse validated
                    assets.
                  </li>
                )}
              </ul>

              {/* ACTION SECTIONS */}
              <div style={{ marginTop: "0.4rem", marginBottom: "0.6rem" }}>
                <div>
                  <div style={actionSectionHeading}>
                    Capture new templates, checklists, and reports
                  </div>
                  <div style={actionSectionText}>
                    Use this when you want to add new knowledge into the
                    catalogue.
                  </div>
                  <div style={actionButtonsRow}>
                    <Link to="/upload" style={primaryActionButton}>
                      + Upload new asset
                    </Link>
                  </div>
                </div>

                <div>
                  <div style={actionSectionHeading}>
                    Find existing, validated assets
                  </div>
                  <div style={actionSectionText}>
                    Use this when you want to search and reuse trusted content.
                  </div>
                  <div style={actionButtonsRow}>
                    <Link to="/search" style={primaryActionButton}>
                      Search assets
                    </Link>
                  </div>
                </div>

                <div>
                  <div style={actionSectionHeading}>
                    Review assets awaiting validation
                  </div>
                  <div style={actionSectionText}>
                    Champions can decide which assets are ready for wider reuse.
                  </div>
                  <div style={actionButtonsRow}>
                    <Link to="/review" style={primaryActionButton}>
                      Review console
                    </Link>
                  </div>
                </div>
              </div>

              {/* STATS */}
              <div style={statsGrid}>
                <div style={statCard}>
                  <div style={statLabel}>Total assets</div>
                  <div style={statNumber}>32</div>
                  <div style={statHint}>Uploaded in this prototype</div>
                </div>
                <div style={statCard}>
                  <div style={statLabel}>Validated</div>
                  <div style={statNumber}>18</div>
                  <div style={statHint}>Available to consumers</div>
                </div>
                <div style={statCard}>
                  <div style={statLabel}>Pending review</div>
                  <div style={statNumber}>5</div>
                  <div style={statHint}>Waiting on champions</div>
                </div>
                <div style={statCard}>
                  <div style={statLabel}>Average rating</div>
                  <div style={statNumber}>4.3</div>
                  <div style={statHint}>From consumer feedback</div>
                </div>
              </div>

              {/* ACTIVITY + DONUT */}
              <div style={activityWrapper}>
                <div style={activityHeader}>
                  <p style={smallHeading}>Weekly uploads (mock data)</p>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: COLORS.mutedText
                    }}
                  >
                    Mon – Fri
                  </span>
                </div>
                <div style={activityBars}>
                  <div style={{ ...barBase, height: "30%" }} />
                  <div style={{ ...barBase, height: "55%" }} />
                  <div style={{ ...barBase, height: "45%" }} />
                  <div style={{ ...barBase, height: "80%" }} />
                  <div style={{ ...barBase, height: "60%" }} />
                </div>

                <div style={donutWrapper}>
                  <div style={donut}>
                    <div style={donutInner}>72%</div>
                  </div>
                  <div
                    style={{
                      fontSize: "0.82rem",
                      color: COLORS.mutedText,
                      maxWidth: 260
                    }}
                  >
                    <strong style={{ color: COLORS.darkText }}>
                      Catalogue completion
                    </strong>
                    <br />
                    72% of planned core knowledge assets have been captured in
                    this prototype.
                  </div>
                </div>
              </div>

              {/* RECENT UPDATES */}
              <h3 style={updatesTitle}>Recent updates</h3>
              <ul style={updatesList}>
                <li>• “Project Onboarding Template” approved by a champion.</li>
                <li>• “Release Checklist” rated highly by consumers this week.</li>
                <li>
                  • New assets added to the knowledge buckets awaiting review.
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div style={rightColumn}>
            <div style={cardStyle}>
              <div style={sideCardTitle}>Knowledge buckets</div>
              <span style={pill}>Sample structure</span>
              <div style={folderStrip}>
                <div style={folderCard}>
                  <span style={folderName}>Project reports</span>
                  <span style={folderMeta}>6 assets · 3 validated</span>
                </div>
                <div style={folderCard}>
                  <span style={folderName}>Methods &amp; checklists</span>
                  <span style={folderMeta}>8 assets · 5 validated</span>
                </div>
                <div style={folderCard}>
                  <span style={folderName}>Templates</span>
                  <span style={folderMeta}>10 assets · 7 validated</span>
                </div>
                <div style={folderCard}>
                  <span style={folderName}>Lessons learned</span>
                  <span style={folderMeta}>8 assets · 3 validated</span>
                </div>
              </div>
            </div>

            <div style={cardStyle}>
              <div style={sideCardTitle}>Today’s focus</div>
              <span style={pill}>Prototype guidance</span>
              <ul
                style={{
                  ...updatesList,
                  marginTop: "0.5rem"
                }}
              >
                <li>• Creators: add at least 2 new assets using Upload.</li>
                <li>• Champions: clear the pending items in Review.</li>
                <li>
                  • Consumers: search for “onboarding” and rate useful assets.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
