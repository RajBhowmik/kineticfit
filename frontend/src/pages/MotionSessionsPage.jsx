import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets.js";
import { getMotionSessions, createMotionSession, deleteMotionSession } from "../services/api.js";
import DashboardNav from "../components/DashboardNav.jsx";
import SpotlightCard from "../components/SpotlightCard.jsx";
import Skeleton from "../components/Skeleton.jsx";
import Hero3D from "../components/Hero3D";

export default function MotionSessionsPage() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ sessionType: "Running", duration: "", avgIntensity: "", peakForce: "", strideSymmetry: "", notes: "" });
  const [saving, setSaving] = useState(false);

  const load = () => {
    getMotionSessions().then(setSessions).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await createMotionSession(form);
      setForm({ sessionType: "Running", duration: "", avgIntensity: "", peakForce: "", strideSymmetry: "", notes: "" });
      setShowForm(false);
      load();
    } catch { /* ignore */ }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this session?")) return;
    await deleteMotionSession(id).catch(() => {});
    load();
  };

  return (
    <section className="aurora-bg noise relative overflow-hidden min-h-screen">
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-90"><Hero3D /></div>
      <DashboardNav />
      <main className="max-w-4xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-gradient" style={{ color: "var(--text-1)" }}>Motion Sessions</h1>
            <p className="text-sm" style={{ color: "var(--text-2)" }}>Track your biomechanical data</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary magnetic pulse-glow px-5 py-2 rounded-full text-sm font-semibold">
            <Icon icon="mynaui:plus-solid" className="w-4 h-4 inline mr-1" />
            Log session
          </button>
        </div>

        {showForm && (
          <motion.form initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSubmit} className="card p-6 rounded-3xl mb-8 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Type</label>
                <select className="input w-full" value={form.sessionType} onChange={(e) => setForm({ ...form, sessionType: e.target.value })}>
                  {["Running", "Cycling", "CrossFit", "Soccer", "Basketball", "Tennis", "Swimming", "Strength"].map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Duration (min)</label>
                <input type="number" className="input w-full" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} required />
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Avg Intensity (1-10)</label>
                <input type="number" step="0.1" min="1" max="10" className="input w-full" value={form.avgIntensity} onChange={(e) => setForm({ ...form, avgIntensity: e.target.value })} required />
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Peak Force (N)</label>
                <input type="number" className="input w-full" value={form.peakForce} onChange={(e) => setForm({ ...form, peakForce: e.target.value })} required />
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Stride Symmetry (%)</label>
                <input type="number" step="0.1" className="input w-full" value={form.strideSymmetry} onChange={(e) => setForm({ ...form, strideSymmetry: e.target.value })} />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Notes</label>
              <textarea className="input w-full" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="btn-primary px-6 py-2 rounded-full text-sm font-semibold">
                {saving ? "Saving..." : "Save session"}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary px-6 py-2 rounded-full text-sm font-semibold">Cancel</button>
            </div>
          </motion.form>
        )}

        {loading ? (
          <div className="space-y-4">{[1, 2, 3].map((i) => <Skeleton key={i} className="shimmer" variant="rect" h="80px" />)}</div>
        ) : sessions.length === 0 ? (
          <div className="card p-8 rounded-3xl text-center" style={{ color: "var(--text-2)" }}>
            <Icon icon="mynaui:chart-bar-solid" className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>No sessions yet. Log your first one to start building your motion profile.</p>
          </div>
        ) : (
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-3">
            {sessions.map((s) => (
              <motion.div key={s.id} variants={fadeUp}>
                <SpotlightCard variant="lift" className="card p-4 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}>
                      <Icon icon="mynaui:chart-bar-solid" className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm" style={{ color: "var(--text-1)" }}>{s.sessionType}</h3>
                      <p className="text-xs" style={{ color: "var(--text-2)" }}>
                        <span className="count-up text-gradient tabular-nums">{s.duration}</span>min · Intensity <span className="count-up text-gradient tabular-nums">{s.avgIntensity}</span> · Peak <span className="count-up text-gradient tabular-nums">{s.peakForce}</span>N
                        {s.strideSymmetry ? <> · Symmetry <span className="count-up text-gradient tabular-nums">{s.strideSymmetry}</span>%</> : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="pill text-xs" style={{ color: "var(--text-2)" }}>{new Date(s.createdAt).toLocaleDateString()}</span>
                    <button onClick={() => handleDelete(s.id)} className="text-red-400 hover:text-red-600" style={{ transition: "color var(--dur-fast) var(--ease-hover)" }}>
                      <Icon icon="mynaui:trash-solid" className="w-4 h-4" />
                    </button>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        )}
      </main>
    </section>
  );
}