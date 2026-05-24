import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets.js";
import { getRecoveryLogs, createRecoveryLog, deleteRecoveryLog, generateRecoveryInsight } from "../services/api.js";
import DashboardNav from "../components/DashboardNav.jsx";
import SpotlightCard from "../components/SpotlightCard.jsx";
import Skeleton from "../components/Skeleton.jsx";
import Hero3D from "../components/Hero3D";

export default function RecoveryPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [insight, setInsight] = useState(null);
  const [insightLoading, setInsightLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ date: new Date().toISOString().split("T")[0], recoveryScore: "", sleepHours: "", hrv: "", soreness: "5", mood: "5", notes: "" });

  const load = () => {
    getRecoveryLogs().then(setLogs).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await createRecoveryLog(form);
      setForm({ date: new Date().toISOString().split("T")[0], recoveryScore: "", sleepHours: "", hrv: "", soreness: "5", mood: "5", notes: "" });
      setShowForm(false);
      load();
    } catch { /* ignore */ }
    setSaving(false);
  };

  const handleInsight = async () => {
    setInsightLoading(true);
    try {
      const data = await generateRecoveryInsight();
      setInsight(data);
    } catch { /* ignore */ }
    setInsightLoading(false);
  };

  return (
    <section className="aurora-bg noise relative overflow-hidden min-h-screen">
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-90"><Hero3D /></div>
      <DashboardNav />
      <main className="max-w-4xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-gradient text-2xl font-extrabold">Recovery Pulse</h1>
            <p className="text-sm" style={{ color: "var(--text-2)" }}>Track how your body bounces back</p>
          </div>
          <div className="flex gap-3">
            <button onClick={handleInsight} disabled={insightLoading} className="btn-secondary px-4 py-2 rounded-full text-sm font-semibold">
              <Icon icon="mynaui:sparkles-solid" className="w-4 h-4 inline mr-1" />
              {insightLoading ? "Analyzing..." : "AI Insight"}
            </button>
            <button onClick={() => setShowForm(!showForm)} className="btn-primary magnetic pulse-glow px-5 py-2 rounded-full text-sm font-semibold">
              Log check-in
            </button>
          </div>
        </div>

        {insight && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="card p-6 rounded-3xl mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Icon icon="mynaui:sparkles-solid" className="w-5 h-5" style={{ color: "var(--brand)" }} />
              <h3 className="font-bold" style={{ color: "var(--text-1)" }}>AI Recovery Insight</h3>
              <span className="pill text-xs">{insight.readinessToTrain}</span>
              <span className="pill text-xs">{insight.trend}</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-xs font-semibold mb-2" style={{ color: "var(--text-2)" }}>Insights</h4>
                <ul className="space-y-1">{insight.insights?.map((i, idx) => <li key={idx} className="text-xs" style={{ color: "var(--text-2)" }}>• {i}</li>)}</ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold mb-2" style={{ color: "var(--text-2)" }}>Recommendations</h4>
                <ul className="space-y-1">{insight.recommendations?.map((r, idx) => <li key={idx} className="text-xs" style={{ color: "var(--text-2)" }}>• {r}</li>)}</ul>
              </div>
            </div>
          </motion.div>
        )}

        {showForm && (
          <motion.form initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSubmit} className="card p-6 rounded-3xl mb-8 space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Date</label>
                <input type="date" className="input w-full" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Recovery Score (0-100)</label>
                <input type="number" min="0" max="100" className="input w-full" value={form.recoveryScore} onChange={(e) => setForm({ ...form, recoveryScore: e.target.value })} required />
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Sleep (hours)</label>
                <input type="number" step="0.5" className="input w-full" value={form.sleepHours} onChange={(e) => setForm({ ...form, sleepHours: e.target.value })} required />
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>HRV (optional)</label>
                <input type="number" className="input w-full" value={form.hrv} onChange={(e) => setForm({ ...form, hrv: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Soreness (1-10)</label>
                <input type="range" min="1" max="10" className="w-full" value={form.soreness} onChange={(e) => setForm({ ...form, soreness: e.target.value })} />
                <span className="text-xs" style={{ color: "var(--text-2)" }}>{form.soreness}/10</span>
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Mood (1-10)</label>
                <input type="range" min="1" max="10" className="w-full" value={form.mood} onChange={(e) => setForm({ ...form, mood: e.target.value })} />
                <span className="text-xs" style={{ color: "var(--text-2)" }}>{form.mood}/10</span>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Notes</label>
              <textarea className="input w-full" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="btn-primary px-6 py-2 rounded-full text-sm font-semibold">{saving ? "Saving..." : "Save"}</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary px-6 py-2 rounded-full text-sm font-semibold">Cancel</button>
            </div>
          </motion.form>
        )}

        {loading ? (
          <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="shimmer card rounded-3xl" style={{ height: "72px" }} />)}</div>
        ) : logs.length === 0 ? (
          <div className="card p-8 rounded-3xl text-center" style={{ color: "var(--text-2)" }}>
            <Icon icon="mynaui:heart-solid" className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>No recovery data yet. Log your first check-in to start tracking.</p>
          </div>
        ) : (
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-3">
            {logs.map((log) => (
              <motion.div key={log.id} variants={fadeUp}>
                <SpotlightCard variant="lift" className="card p-4 rounded-3xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center justify-center w-14 h-14 rounded-2xl" style={{ background: "var(--surface-2)" }}>
                      <span className="count-up text-gradient text-lg font-extrabold tabular-nums">{log.recoveryScore}</span>
                      <span className="text-[10px]" style={{ color: "var(--text-2)" }}>score</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: "var(--text-1)" }}>{log.date}</p>
                      <p className="text-xs" style={{ color: "var(--text-2)" }}>
                        Sleep: {log.sleepHours}h · Soreness: {log.soreness}/10 · Mood: {log.mood}/10
                        {log.hrv ? ` · HRV: ${log.hrv}` : ""}
                      </p>
                      {log.notes && <p className="text-xs mt-1" style={{ color: "var(--text-2)" }}>{log.notes}</p>}
                    </div>
                  </div>
                  <button onClick={() => { deleteRecoveryLog(log.id).then(load).catch(() => {}); }} className="btn-secondary p-2 rounded-full" aria-label="Delete log">
                    <Icon icon="mynaui:trash" className="w-4 h-4" />
                  </button>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        )}
      </main>
    </section>
  );
}