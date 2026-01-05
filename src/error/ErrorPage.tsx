import React, {  useMemo } from "react";
import { parseQuery } from "./query";
import { mapAuth0Error } from "./errorMap";
import logo from "../assets/branding/logo.png";

function genRefId(): string {
  const rnd = crypto.getRandomValues(new Uint32Array(2));
  return `ERR-${rnd[0].toString(16)}-${rnd[1].toString(16)}`.toUpperCase();
}

export default function ErrorPage() {
  const q = useMemo(() => parseQuery(window.location.search), []);
  const view = useMemo(() => mapAuth0Error(q.error), [q.error]);


  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Icon */}
        <div style={styles.iconWrapper}>
           <img
    src={logo}
    alt="Vistra"
    style={styles.logo}
  />
        </div>

        {/* Title */}
        <h1 style={styles.title}>Oops!</h1>

        {/* Subtitle */}
        <p style={styles.subtitle}>{view.title}</p>

        {/* Description */}
        <p style={styles.description}>
          {view.message}
        </p>

        {/* Info Box */}
        <div style={styles.infoBox}>
          <div><strong>Application:</strong> {q.application}</div>
          <div><strong>User:</strong> {q.user}</div>
          <div><strong>Error Code:</strong> {q.errorCode}</div>
          <div><strong>Reason:</strong> {q.error_description}</div>
        </div>

        {/* Divider */}
        <hr style={styles.divider} />

        {/* CTA */}
        <button
          style={styles.button}
          onClick={() => {
            window.location.href = "mailto:support@company.com";
          }}
        >
          Contact Support
        </button>

        {/* Footer */}
        <div style={styles.footer}>
          Powered by <strong>Vistra</strong>
        </div>
      </div>
    </div>
  );
}


/* -------------------- Styles -------------------- */

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f2f4f7",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    width: "100%",
    maxWidth: 520,
    padding: "32px 28px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    textAlign: "center"
  },
  iconWrapper: {
    display: "flex",
    justifyContent: "center",
    marginBottom: 16,
    height: 75
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: "50%",
    border: "2px solid #cbd5e1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#64748b",
    fontSize: 20
  },
  title: {
    margin: "8px 0",
    fontSize: 32,
    fontWeight: 700,
    color: "#0f172a"
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 600,
    color: "#334155",
    marginBottom: 12
  },
  description: {
    fontSize: 14,
    color: "#475569",
    lineHeight: 1.6,
    marginBottom: 24
  },
  infoBox: {
    backgroundColor: "#eef4ff",
    borderRadius: 8,
    padding: "16px 14px",
    textAlign: "left",
    fontSize: 14,
    color: "#1e293b",
    marginBottom: 24
  },
  divider: {
    border: "none",
    borderTop: "1px solid #e5e7eb",
    margin: "24px 0"
  },
  button: {
    backgroundColor: "#1d4ed8",
    color: "#ffffff",
    border: "none",
    borderRadius: 8,
    padding: "12px 24px",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer"
  },
  footer: {
    marginTop: 20,
    fontSize: 12,
    color: "#64748b"
  }
};