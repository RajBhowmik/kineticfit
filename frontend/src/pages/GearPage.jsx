import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets.js";
import { getGearRecommendations, generateGearAnalysis } from "../services/api.js";
import DashboardNav from "../components/DashboardNav.jsx";
import MagneticCard from "../components/MagneticCard.jsx";
import Skeleton from "../components/Skeleton.jsx";
import StatCounter from "../components/StatCounter.jsx";
import Hero3D from "../components/Hero3D";

const gearIcons = {
  shoes: "mynaui:rocket-solid",
  compression_top: "mynaui:shield-check-solid",
  compression_bottom: "mynaui:chart-bar-solid",
  socks: "mynaui:heart-solid",
  sleeves: "mynaui:sparkles-solid",
  general: "mynaui:sparkles-solid",
};

export default function GearPage() {
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  const load = () => {
    getGearRecommendations().then(setRecs).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      await generateGearAnalysis();
      load();
    } catch { /* ignore */ }
    setGenerating(false);
  };

  return (
    <section className="min-h-screen aurora-bg noise relative overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-90"><Hero3D /></div>
      <DashboardNav />
      <main className="max-w-5xl mx-auto px-6 py-10 relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-gradient">Performance Grid</h1>
            <p className="text-sm" style={{ color: "var(--text-2)" }}>AI-powered gear recommendations based on your data</p>
          </div>
          <button onClick={handleGenerate} disabled={generating} className="btn-primary magnetic pulse-glow px-5 py-2 rounded-full text-sm font-semibold">
            <Icon icon="mynaui:sparkles-solid" className="w-4 h-4 inline mr-1" />
            {generating ? "Analyzing..." : "Generate recs"}
          </button>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">{[1, 2, 3].map((i) => <Skeleton key={i} variant="card" h="200px" />)}</div>
        ) : recs.length === 0 ? (
          <div className="card p-8 rounded-3xl text-center" style={{ color: "var(--text-2)" }}>
            <Icon icon="mynaui:shield-check-solid" className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>No gear recommendations yet. Log some motion sessions first, then generate your personalized recs.</p>
          </div>
        ) : (
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid md:grid-cols-3 gap-6">
            {recs.map((rec) => (
              <motion.div key={rec.id} variants={fadeUp}>
                <MagneticCard className="card p-6 rounded-3xl h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}>
                      <Icon icon={gearIcons[rec.gearType] || gearIcons.general} className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="pill text-xs">{rec.gearType.replace("_", " ")}</span>
                    </div>
                  </div>
                  <h3 className="font-bold mb-2" style={{ color: "var(--text-1)" }}>{rec.gearName}</h3>
                  <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--text-2)" }}>{rec.reason}</p>

                  <div className="flex items-baseline gap-2 mb-3">
                    <StatCounter value={rec.fitScore} className="text-2xl font-extrabold count-up text-gradient tabular-nums" />
                    <span className="text-xs" style={{ color: "var(--text-2)" }}>fit score</span>
                  </div>

                  {rec.materialRec && (
                    <p className="text-xs" style={{ color: "var(--text-2)" }}>
                      <span className="font-semibold" style={{ color: "var(--text-1)" }}>Material:</span> {rec.materialRec}
                    </p>
                  )}

                  {rec.compressionZones && typeof rec.compressionZones === "object" && (
                    <div className="mt-3 space-y-1">
                      <span className="text-xs font-semibold" style={{ color: "var(--text-1)" }}>Compression zones:</span>
                      {Object.entries(rec.compressionZones).map(([zone, level]) => (
                        <div key={zone} className="flex items-center gap-2 text-xs" style={{ color: "var(--text-2)" }}>
                          <span className="capitalize w-16">{zone}</span>
                          <div className="flex-1 h-1.5 rounded-full" style={{ background: "var(--surface-2)" }}>
                            <div
                              className="h-full rounded-full"
                              style={{
                                background: "var(--brand)",
                                width: level === "high" ? "90%" : level === "medium" ? "60%" : "30%",
                              }}
                            />
                          </div>
                          <span className="capitalize w-12 text-right">{level}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </MagneticCard>
              </motion.div>
            ))}
          </motion.div>
        )}
      </main>
    </section>
  );
}