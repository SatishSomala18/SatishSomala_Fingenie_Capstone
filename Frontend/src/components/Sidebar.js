import React from "react";
import { Link, useLocation } from "react-router-dom";
import { getRole } from "../utils/auth";

function NavItem({ to, icon, label, badge, badgeVariant = "yellow" }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className="d-flex align-items-center gap-2 text-decoration-none"
      style={{
        fontSize: "13.5px",
        padding: "9px 12px",
        margin: "1px 8px",
        borderRadius: "8px",
        color: isActive ? "#fff" : "rgba(255,255,255,0.55)",
        background: isActive ? "rgba(99,130,255,0.18)" : "transparent",
        border: isActive
          ? "1px solid rgba(99,130,255,0.35)"
          : "1px solid transparent",
        transition: "all 0.15s ease",
        fontWeight: isActive ? 500 : 400,
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = "rgba(255,255,255,0.07)";
          e.currentTarget.style.color = "rgba(255,255,255,0.9)";
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = "rgba(255,255,255,0.55)";
          e.currentTarget.style.borderColor = "transparent";
        }
      }}
    >
      <i
        className={`bi ${icon}`}
        style={{
          fontSize: "15px",
          flexShrink: 0,
          color: isActive ? "#a5b4fc" : "inherit",
        }}
      />
      <span style={{ flex: 1 }}>{label}</span>
      {badge != null && (
        <span
          style={{
            fontSize: "10px",
            fontWeight: 500,
            borderRadius: "20px",
            padding: "1px 7px",
            background:
              badgeVariant === "red"
                ? "rgba(239,68,68,0.18)"
                : "rgba(250,204,21,0.2)",
            color: badgeVariant === "red" ? "#fca5a5" : "#facc15",
            border: `0.5px solid ${badgeVariant === "red"
              ? "rgba(239,68,68,0.25)"
              : "rgba(250,204,21,0.3)"
              }`,
          }}
        >
          {badge}
        </span>
      )}
    </Link>
  );
}

function SectionLabel({ label }) {
  return (
    <div
      style={{
        padding: "16px 20px 4px",
        fontSize: "9.5px",
        letterSpacing: "1.5px",
        textTransform: "uppercase",
        color: "rgba(255,255,255,0.28)",
        fontWeight: 500,
      }}
    >
      {label}
    </div>
  );
}

function Divider() {
  return (
    <div
      style={{
        height: "0.5px",
        background: "rgba(255,255,255,0.06)",
        margin: "6px 16px",
      }}
    />
  );
}

function ActionItem({ icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="d-flex align-items-center gap-2"
      style={{
        fontSize: "13.5px",
        padding: "9px 12px",
        margin: "1px 8px",
        borderRadius: "8px",
        color: "rgba(255,255,255,0.55)",
        background: "transparent",
        border: "1px solid transparent",
        width: "calc(100% - 16px)",
        textAlign: "left",
        cursor: "pointer",
        fontFamily: "inherit",
        transition: "all 0.15s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(255,255,255,0.07)";
        e.currentTarget.style.color = "rgba(255,255,255,0.9)";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.color = "rgba(255,255,255,0.55)";
        e.currentTarget.style.borderColor = "transparent";
      }}
    >
      <i className={`bi ${icon}`} style={{ fontSize: "15px", flexShrink: 0 }} />
      <span>{label}</span>
    </button>
  );
}

function Sidebar({ onBankingAction }) {
  const role = getRole();

  return (
    <div
      style={{
        minHeight: "calc(100vh - 56px)",
        width: "230px",
        background: "linear-gradient(175deg, #440df9 0%, #a043f1 50%, #ea33bc 100%)",
        position: "sticky",
        top: "56px",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        padding: "20px 0 12px",
        flexShrink: 0,
      }}
    >
      {role === "USER" && (
        <>
          <SectionLabel label="Main" />
          <NavItem to="/dashboard" icon="bi-speedometer2" label="Dashboard" />
          <NavItem to="/transactions" icon="bi-clock-history" label="Transactions" />
          <NavItem to="/investments" icon="bi-graph-up-arrow" label="Investments" />
          <NavItem to="/loans" icon="bi-credit-card-2-front" label="Loans" />
          <NavItem to="/qr-payment" icon="bi-qr-code-scan" label="QR Payment" />

          <Divider />
          <SectionLabel label="Banking Services" />
          {onBankingAction ? (
            <>
              <ActionItem icon="bi-arrow-down-circle" label="Deposit" onClick={() => onBankingAction("deposit")} />
              <ActionItem icon="bi-arrow-up-circle" label="Withdraw" onClick={() => onBankingAction("withdraw")} />
              <ActionItem icon="bi-arrow-left-right" label="Transfer" onClick={() => onBankingAction("transfer")} />
              <NavItem to="/transactions" icon="bi-list-ul" label="Transactions" />
            </>
          ) : (
            <>
              <NavItem to="/deposit" icon="bi-arrow-down-circle" label="Deposit" />
              <NavItem to="/withdraw" icon="bi-arrow-up-circle" label="Withdraw" />
              <NavItem to="/transfer" icon="bi-arrow-left-right" label="Transfer" />
              <NavItem to="/transactions" icon="bi-list-ul" label="Transactions" />
            </>
          )}

          <Divider />
          <SectionLabel label="Financial Services" />
          <NavItem to="/loan-application" icon="bi-file-earmark-text" label="Apply for Loan" />
          <NavItem to="/loans" icon="bi-layout-text-sidebar" label="Loan Dashboard" />
          <NavItem to="/investments" icon="bi-graph-up" label="Investments" />
          <NavItem to="/investment-calculator" icon="bi-calculator" label="Calculator" />
        </>
      )}

      {role === "ADMIN" && (
        <>
          <SectionLabel label="Overview" />
          <NavItem to="/admin" icon="bi-speedometer2" label="Admin Dashboard" />
          <NavItem to="/analytics" icon="bi-bar-chart-line" label="Analytics" />
          <NavItem to="/users" icon="bi-people-fill" label="User Management" />
          <NavItem to="/fraud" icon="bi-shield-exclamation" label="Fraud Monitoring" />

          <Divider />
          <SectionLabel label="Admin Access" />
          <NavItem to="/admin/credit-profiles" icon="bi-person-vcard" label="Credit Profile Management" />
          <NavItem to="/admin/banking-ops" icon="bi-bank" label="Banking Operations" />

          <Divider />
          <SectionLabel label="Loans" />
          <NavItem to="/loans" icon="bi-credit-card-2-front" label="Loan Dashboard" />
          <NavItem to="/emi-calculator" icon="bi-calculator" label="EMI Calculator" />

          <Divider />
          <SectionLabel label="Investments" />
          <NavItem to="/investments" icon="bi-graph-up-arrow" label="Investment Products" />
          <NavItem to="/investment-calculator" icon="bi-calculator" label="Investment Calculator" />
        </>
      )}
    </div>
  );
}

export default Sidebar;