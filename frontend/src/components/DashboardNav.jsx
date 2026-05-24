import { Link, useLocation } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useAuth } from "../hooks/useAuth.jsx";

const links = [
  { to: "/dashboard", label: "Home", icon: "mynaui:home-solid" },
  { to: "/motion", label: "Motion", icon: "mynaui:chart-bar-solid" },
  { to: "/training", label: "Training", icon: "mynaui:rocket-solid" },
  { to: "/recovery", label: "Recovery", icon: "mynaui:heart-solid" },
  { to: "/teams", label: "Teams", icon: "mynaui:users-group-solid" },
  { to: "/gear", label: "Gear", icon: "mynaui:shield-check-solid" },
];

export default function DashboardNav() {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();

  return (
    <nav className="glass-nav sticky top-0 z-50 flex items-center justify-between px-6 py-3">
      <Link to="/dashboard" className="flex items-center gap-2">
        <div className="card w-8 h-8 rounded-xl flex items-center justify-center !p-0" style={{ background: "var(--brand)", boxShadow: "0 3px 8px var(--brand-glow)" }}>
          <Icon icon="mynaui:sparkles-solid" className="w-4 h-4 text-white" />
        </div>
        <span className="text-base font-extrabold" style={{ color: "var(--text-1)" }}>KineticFit</span>
      </Link>

      <div className="hidden md:flex items-center gap-1">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${pathname === l.to ? "pill" : ""}`}
            style={{
              background: pathname === l.to ? "var(--brand-soft)" : "transparent",
              color: pathname === l.to ? "var(--brand)" : "var(--text-2)",
              transition: "all var(--dur-fast) var(--ease-hover)",
            }}
          >
            <Icon icon={l.icon} className="w-4 h-4" />
            {l.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs font-medium hidden sm:inline" style={{ color: "var(--text-2)" }}>
          {user?.name}
        </span>
        <button
          onClick={logout}
          className="btn-secondary text-xs font-medium px-3 py-1.5 rounded-full"
          style={{ color: "var(--text-2)", background: "var(--surface-2)", transition: "opacity var(--dur-fast) var(--ease-hover)" }}
        >
          Sign out
        </button>
      </div>
    </nav>
  );
}