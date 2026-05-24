import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets.js";
import { useAuth } from "../hooks/useAuth.jsx";
import { getMotionSessions, getTrainingPlans, getRecoveryLogs, getTeams, getGearRecommendations } from "../services/api.js";
import DashboardNav from "../components/DashboardNav.jsx";
import SpotlightCard from "../components/SpotlightCard.jsx";
import StatCounter from "../components/StatCounter.jsx";
import Skeleton from "../components/Skeleton.jsx";
import Hero3D from "../components/Hero3D";

export default function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getMotionSessions().catch(() => []),
      getTrainingPlans().catch(() => []),
      getRecoveryLogs().catch(() => []),
      getTeams().catch(() => []),
      getGearRecommendations().catch(() => []),
    ]).then(([sessions, plans, recovery, teams, gear]) => {
      setData({ sessions, plans, recovery, teams, gear });
      setLoading(false);
    });
  }, []);

  const latestRecovery = data?.recovery?.[0];
  const activePlan = data?.plans?.find((p) => p.active);

  return (
    <section className="aurora-bg noise relative overflow-hidden min-h-screen">
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-90"><Hero3D /></div>
      <DashboardNav />

      <main className="max-w-5xl mx-auto px-6 py-10">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={fadeUp} className="mb-8">
            <h1 className="text-2xl font-extrabold text-gradient">
              Hey, {user?.name || "Athlete"} 👋
            </h1>
            <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>
              Here's what's happening with your training.
            </p>
          </motion.div>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => <Skeleton key={i} variant="card" h="140px" className="shimmer" />)}
            </div>
          ) : (
            <>
              {/* Quick stats */}
              <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { label: "Sessions", value: data.sessions.length, icon: "mynaui:chart-bar-solid", color: "var(--brand)" },
                  { label: "Active Plans", value: data.plans.filter((p) => p.active).length, icon: "mynaui:rocket-solid", color: "var(--accent)" },
                  { label: "Recovery Logs", value: data.recovery.length, icon: "mynaui:heart-solid", color: "var(--brand)" },
                  { label: "Teams", value: data.teams.length, icon: "mynaui:users-group-solid", color: "var(--accent)" },
                ].map((s) => (
                  <div key={s.label} className="card p-4 rounded-2xl text-center">
                    <Icon icon={s.icon} className="w-6 h-6 mx-auto mb-2" style={{ color: s.color }} />
                    <StatCounter value={s.value} className="count-up text-gradient text-2xl font-extrabold tabular-nums" />
                    <p className="text-xs font-medium mt-1" style={{ color: "var(--text-2)" }}>{s.label}</p>
                  </div>
                ))}
              </motion.div>

              {/* Widgets */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Recovery widget */}
                <motion.div variants={fadeUp}>
                  <SpotlightCard variant="lift" className="card p-6 rounded-3xl">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}>
                        <Icon icon="mynaui:heart-solid" className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm" style={{ color: "var(--text-1)" }}>Recovery Pulse</h3>
                        <p className="text-xs" style={{ color: "var(--text-2)" }}>Latest check-in</p>
                      </div>
                    </div>
                    {latestRecovery ? (
                      <div className="space-y-2">
                        <div className="flex items-baseline gap-2">
                          <StatCounter value={latestRecovery.recoveryScore} className="count-up text-3xl font-extrabold text-gradient tabular-nums" />
                          <span className="text-sm" style={{ color: "var(--text-2)" }}>/ 100</span>
                        </div>
                        <div className="flex gap-4 text-xs" style={{ color: "var(--text-2)" }}>
                          <span>Sleep: {latestRecovery.sleepHours}h</span>
                          <span>Soreness: {latestRecovery.soreness}/10</span>
                          <span>Mood: {latestRecovery.mood}/10</span>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm" style={{ color: "var(--text-2)" }}>No recovery data yet. <Link to="/recovery" style={{ color: "var(--brand)" }}>Log your first check-in →</Link></p>
                    )}
                  </SpotlightCard>
                </motion.div>

                {/* Training widget */}
                <motion.div variants={fadeUp}>
                  <SpotlightCard variant="lift" className="card p-6 rounded-3xl">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
                        <Icon icon="mynaui:rocket-solid" className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm" style={{ color: "var(--text-1)" }}>Active Plan</h3>
                        <p className="text-xs" style={{ color: "var(--text-2)" }}>Current training</p>
                      </div>
                    </div>
                    {activePlan ? (
                      <div className="space-y-2">
                        <h4 className="font-bold" style={{ color: "var(--text-1)" }}>{activePlan.name}</h4>
                        <div className="flex gap-3 text-xs" style={{ color: "var(--text-2)" }}>
                          <span className="pill">{activePlan.difficulty}</span>
                          <span>{activePlan.weeklyLoad} min/week</span>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm" style={{ color: "var(--text-2)" }}>No active plan. <Link to="/training" style={{ color: "var(--brand)" }}>Create one →</Link></p>
                    )}
                  </SpotlightCard>
                </motion.div>

                {/* Gear widget */}
                <motion.div variants={fadeUp}>
                  <SpotlightCard variant="lift" className="card p-6 rounded-3xl">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}>
                        <Icon icon="mynaui:shield-check-solid" className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm" style={{ color: "var(--text-1)" }}>Gear Recs</h3>
                        <p className="text-xs" style={{ color: "var(--text-2)" }}>{data.gear.length} recommendations</p>
                      </div>
                    </div>
                    {data.gear.length > 0 ? (
                      <div className="space-y-1">
                        {data.gear.slice(0, 2).map((g) => (
                          <div key={g.id} className="text-xs flex justify-between" style={{ color: "var(--text-2)" }}>
                            <span className="pill">{g.name}</span>
                            <span>{g.category}</span>
                          </div>
                        ))}
                        <Link to="/gear" className="text-xs font-medium block mt-2" style={{ color: "var(--brand)" }}>View all →</Link>
                      </div>
                    ) : (
                      <p className="text-sm" style={{ color: "var(--text-2)" }}>No gear recommendations yet.</p>
                    )}
                  </SpotlightCard>
                </motion.div>

                {/* Teams widget */}
                <motion.div variants={fadeUp}>
                  <SpotlightCard variant="lift" className="card p-6 rounded-3xl">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
                        <Icon icon="mynaui:users-group-solid" className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm" style={{ color: "var(--text-1)" }}>Your Teams</h3>
                        <p className="text-xs" style={{ color: "var(--text-2)" }}>{data.teams.length} teams</p>
                      </div>
                    </div>
                    {data.teams.length > 0 ? (
                      <div className="space-y-1">
                        {data.teams.slice(0, 2).map((t) => (
                          <div key={t.id} className="text-xs flex justify-between" style={{ color: "var(--text-2)" }}>
                            <span className="pill">{t.name}</span>
                            <span>{t.memberCount} members</span>
                          </div>
                        ))}
                        <Link to="/teams" className="text-xs font-medium block mt-2" style={{ color: "var(--brand)" }}>View all →</Link>
                      </div>
                    ) : (
                      <p className="text-sm" style={{ color: "var(--text-2)" }}>No teams yet. <Link to="/teams" style={{ color: "var(--brand)" }}>Join or create one →</Link></p>
                    )}
                  </SpotlightCard>
                </motion.div>
              </div>
            </>
          )}
        </motion.div>
      </main>
    </section>
  );
}