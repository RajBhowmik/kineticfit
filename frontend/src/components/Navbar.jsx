import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { buttonHover } from "../lib/motion-presets.js";

export default function Navbar() {
  return (
    <nav className="glass-nav fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-3">
      <Link to="/" className="flex items-center gap-2 type-shift">
        <div className="w-9 h-9 rounded-2xl flex items-center justify-center card"
          style={{ background: "var(--brand)", boxShadow: "0 4px 12px var(--brand-glow)" }}>
          <Icon icon="mynaui:sparkles-solid" className="w-5 h-5 text-white" />
        </div>
        <span className="text-lg font-extrabold text-gradient">
          KineticFit
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        <a href="#features" className="text-sm font-medium type-shift pill" style={{ color: "var(--text-2)" }}>Features</a>
        <a href="#pricing" className="text-sm font-medium type-shift pill" style={{ color: "var(--text-2)" }}>Pricing</a>
        <a href="#faq" className="text-sm font-medium type-shift pill" style={{ color: "var(--text-2)" }}>FAQ</a>
      </div>

      <div className="flex items-center gap-3">
        <Link to="/login" className="btn-secondary text-sm font-medium type-shift px-5 py-2 rounded-full inline-block">
          Sign in
        </Link>
        <motion.div {...buttonHover}>
          <Link to="/register" className="btn-primary text-sm px-5 py-2 rounded-full inline-block">
            Get started
          </Link>
        </motion.div>
      </div>
    </nav>
  );
}