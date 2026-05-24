import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets.js";
import { register } from "../services/api.js";
import { useAuth } from "../hooks/useAuth.jsx";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [sport, setSport] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await register({ name, email, password, sport: sport || undefined });
      loginUser(data.token, data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="aurora-bg noise relative overflow-hidden min-h-screen flex items-center justify-center px-6 py-12">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="w-full max-w-sm"
      >
        <motion.div variants={fadeUp} className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "var(--brand)", boxShadow: "0 4px 12px var(--brand-glow)" }}>
              <Icon icon="mynaui:sparkles-solid" className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold" style={{ color: "var(--text-1)" }}>KineticFit</span>
          </Link>
          <h1 className="text-2xl font-extrabold text-gradient">Create your account</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>Let's get you moving</p>
        </motion.div>

        <motion.form variants={fadeUp} onSubmit={handleSubmit} className="card p-6 space-y-4 rounded-3xl">
          {error && (
            <div className="pill text-sm text-red-600 bg-red-50 px-4 py-2">{error}</div>
          )}
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Name</label>
            <input type="text" className="input w-full" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Email</label>
            <input type="email" className="input w-full" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Password</label>
            <input type="password" className="input w-full" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
          </div>
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Sport (optional)</label>
            <input type="text" className="input w-full" placeholder="Running, Soccer, CrossFit..." value={sport} onChange={(e) => setSport(e.target.value)} />
          </div>
          <button type="submit" disabled={loading} className="btn-primary magnetic pulse-glow w-full py-3 rounded-full font-semibold">
            {loading ? "Creating account..." : "Get started"}
          </button>
          <p className="text-center text-sm" style={{ color: "var(--text-2)" }}>
            Already have an account?{" "}
            <Link to="/login" className="font-semibold" style={{ color: "var(--brand)" }}>Sign in</Link>
          </p>
        </motion.form>
      </motion.div>
    </section>
  );
}