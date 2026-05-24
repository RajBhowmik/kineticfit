import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets.js";
import { getTrainingPlans, deleteTrainingPlan, generateTrainingPlan } from "../services/api.js";
import DashboardNav from "../components/DashboardNav.jsx";
import SpotlightCard from "../components/SpotlightCard.jsx";
import Skeleton from "../components/Skeleton.jsx";
import Hero3D from "../components/Hero3D";

export default function TrainingPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [showGen, setShowGen] = useState(false);
  const [genForm, setGenForm] = useState({ goal: "", sport: "", daysPerWeek: "4" });
  const [expanded, setExpanded] = useState(null);

  const load = () => {
    getTrainingPlans().then(setPlans).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setGenerating(true);
    try {
      await generateTrainingPlan(genForm);
      setShowGen(false);
      setGenForm({ goal: "", sport: "", daysPerWeek: "4" });
      load();
    } catch { /* ignore */ }
    setGenerating(false);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this plan?")) return;
    await deleteTrainingPlan(id).catch(() => {});
    load();
  };

  return (
    <section className="min-h-screen aurora-bg noise relative overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-90"><Hero3D /></div>
      <DashboardNav />
      <main className="max-w-4xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-gradient" style={{ color: "var(--text-1)" }}>Training Plans</h1>
            <p className="text-sm" style={{ color: "var(--text-2)" }}>AI-generated plans that adapt to your data</p>
          </div>
          <button onClick={() => setShowGen(!showGen)} className="btn-primary magnetic pulse-glow px-5 py-2 rounded-full text-sm font-semibold">
            <Icon icon="mynaui:sparkles-solid" className="w-4 h-4 inline mr-1" />
            Generate plan
          </button>
        </div>

        {showGen && (
          <motion.form initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleGenerate} className="card p-6 rounded-3xl mb-8 space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2">
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Goal</label>
                <input type="text" className="input w-full" placeholder="Run a sub-4 marathon, improve agility..." value={genForm.goal} onChange={(e) => setGenForm({ ...genForm, goal: e.target.value })} required />
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Days/week</label>
                <select className="input w-full" value={genForm.daysPerWeek} onChange={(e) => setGenForm({ ...genForm, daysPerWeek: e.target.value })}>
                  {[2, 3, 4, 5, 6].map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Sport (optional)</label>
              <input type="text" className="input w-full" placeholder="Running, CrossFit..." value={genForm.sport} onChange={(e) => setGenForm({ ...genForm, sport: e.target.value })} />
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={generating} className="btn-primary px-6 py-2 rounded-full text-sm font-semibold">
                {generating ? "Generating with AI..." : "Generate"}
              </button>
              <button type="button" onClick={() => setShowGen(false)} className="btn-secondary px-6 py-2 rounded-full text-sm font-semibold">Cancel</button>
            </div>
          </motion.form>
        )}

        {loading ? (
          <div className="space-y-4">{[1, 2].map((i) => <Skeleton key={i} variant="card" h="120px" className="shimmer" />)}</div>
        ) : plans.length === 0 ? (
          <div className="card p-8 rounded-3xl text-center" style={{ color: "var(--text-2)" }}>
            <Icon icon="mynaui:rocket-solid" className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>No training plans yet. Generate one with AI to get started.</p>
          </div>
        ) : (
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
            {plans.map((plan) => (
              <motion.div key={plan.id} variants={fadeUp}>
                <SpotlightCard variant="lift" className="card p-5 rounded-3xl">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: plan.active ? "var(--brand-soft)" : "var(--surface-2)", color: plan.active ? "var(--brand)" : "var(--text-2)" }}>
                        <Icon icon="mynaui:rocket-solid" className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold" style={{ color: "var(--text-1)" }}>{plan.name}</h3>
                        <div className="flex gap-2 mt-1 flex-wrap">
                          <span className="pill text-xs">{plan.difficulty}</span>
                          <span className="pill text-xs" style={{ color: "var(--text-2)" }}>{plan.weeklyLoad} min/week</span>
                          {plan.active && <span className="pill text-xs" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}>Active</span>}
                        </div>
                        {plan.aiNotes && <p className="text-xs mt-2 leading-relaxed" style={{ color: "var(--text-2)" }}>{plan.aiNotes}</p>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setExpanded(expanded === plan.id ? null : plan.id)} className="btn-secondary text-xs px-3 py-1 rounded-full">
                        {expanded === plan.id ? "Hide" : "View"}
                      </button>
                      <button onClick={() => handleDelete(plan.id)} className="text-red-400 hover:text-red-600">
                        <Icon icon="mynaui:trash-solid" className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {expanded === plan.id && Array.isArray(plan.workouts) && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="mt-4 pt-4 space-y-3 hairline-t">
                      {plan.workouts.map((w, i) => (
                        <div key={i} className="flex gap-3 text-xs">
                          <span className="font-bold w-20 flex-shrink-0" style={{ color: "var(--text-1)" }}>{w.day}</span>
                          <div>
                            <span className="font-medium" style={{ color: "var(--text-1)" }}>{w.type}</span>
                            <span className="ml-2" style={{ color: "var(--text-2)" }}>{w.duration}min</span>
                            {w.exercises && (
                              <ul className="mt-1 space-y-0.5" style={{ color: "var(--text-2)" }}>
                                {w.exercises.map((ex, j) => (
                                  <li key={j}>{ex.name} — {ex.sets}×{ex.reps}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        )}
      </main>
    </section>
  );
}