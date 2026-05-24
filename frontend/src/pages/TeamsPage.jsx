import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets.js";
import { getTeams, createTeam, joinTeam, getTeam, deleteTeam } from "../services/api.js";
import DashboardNav from "../components/DashboardNav.jsx";
import SpotlightCard from "../components/SpotlightCard.jsx";
import Skeleton from "../components/Skeleton.jsx";
import Hero3D from "../components/Hero3D";

export default function TeamsPage() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  const [createForm, setCreateForm] = useState({ name: "", sport: "" });
  const [joinCode, setJoinCode] = useState("");
  const [saving, setSaving] = useState(false);
  const [detail, setDetail] = useState(null);

  const load = () => {
    getTeams().then(setTeams).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await createTeam(createForm);
      setShowCreate(false);
      setCreateForm({ name: "", sport: "" });
      load();
    } catch { /* ignore */ }
    setSaving(false);
  };

  const handleJoin = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await joinTeam(joinCode);
      setShowJoin(false);
      setJoinCode("");
      load();
    } catch { /* ignore */ }
    setSaving(false);
  };

  const viewDetail = async (id) => {
    if (detail?.id === id) { setDetail(null); return; }
    try {
      const d = await getTeam(id);
      setDetail(d);
    } catch { /* ignore */ }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this team?")) return;
    await deleteTeam(id).catch(() => {});
    setDetail(null);
    load();
  };

  return (
    <section className="min-h-screen aurora-bg noise relative overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-90"><Hero3D /></div>
      <DashboardNav />
      <main className="max-w-4xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-gradient">Team Sync</h1>
            <p className="text-sm" style={{ color: "var(--text-2)" }}>Train together, recover together</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => { setShowJoin(!showJoin); setShowCreate(false); }} className="btn-secondary px-4 py-2 rounded-full text-sm font-semibold">
              Join team
            </button>
            <button onClick={() => { setShowCreate(!showCreate); setShowJoin(false); }} className="btn-primary magnetic pulse-glow px-5 py-2 rounded-full text-sm font-semibold">
              Create team
            </button>
          </div>
        </div>

        {showCreate && (
          <motion.form initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleCreate} className="card p-6 rounded-3xl mb-8 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Team Name</label>
                <input type="text" className="input w-full" value={createForm.name} onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })} required />
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Sport</label>
                <input type="text" className="input w-full" value={createForm.sport} onChange={(e) => setCreateForm({ ...createForm, sport: e.target.value })} required />
              </div>
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="btn-primary px-6 py-2 rounded-full text-sm font-semibold">{saving ? "Creating..." : "Create"}</button>
              <button type="button" onClick={() => setShowCreate(false)} className="btn-secondary px-6 py-2 rounded-full text-sm font-semibold">Cancel</button>
            </div>
          </motion.form>
        )}

        {showJoin && (
          <motion.form initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleJoin} className="card p-6 rounded-3xl mb-8 space-y-4">
            <div>
              <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--text-2)" }}>Team Code</label>
              <input type="text" className="input w-full" placeholder="Enter the team invite code" value={joinCode} onChange={(e) => setJoinCode(e.target.value)} required />
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className="btn-primary px-6 py-2 rounded-full text-sm font-semibold">{saving ? "Joining..." : "Join"}</button>
              <button type="button" onClick={() => setShowJoin(false)} className="btn-secondary px-6 py-2 rounded-full text-sm font-semibold">Cancel</button>
            </div>
          </motion.form>
        )}

        {loading ? (
          <div className="space-y-4">{[1, 2].map((i) => <Skeleton key={i} className="shimmer" variant="card" h="100px" />)}</div>
        ) : teams.length === 0 ? (
          <div className="card p-8 rounded-3xl text-center" style={{ color: "var(--text-2)" }}>
            <Icon icon="mynaui:users-group-solid" className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>No teams yet. Create one or join with a code.</p>
          </div>
        ) : (
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
            {teams.map((team) => (
              <motion.div key={team.id} variants={fadeUp}>
                <SpotlightCard variant="lift" className="card p-5 rounded-3xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
                        <Icon icon="mynaui:users-group-solid" className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold" style={{ color: "var(--text-1)" }}>{team.name}</h3>
                        <div className="flex gap-2 mt-1">
                          <span className="pill text-xs">{team.sport}</span>
                          <span className="text-xs" style={{ color: "var(--text-2)" }}>{team.memberCount} members</span>
                          <span className="pill text-xs font-mono">{team.code}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => viewDetail(team.id)} className="btn-secondary text-xs px-3 py-1 rounded-full">
                        {detail?.id === team.id ? "Hide" : "Members"}
                      </button>
                      {team.myRole === "owner" && (
                        <button onClick={() => handleDelete(team.id)} className="text-red-400 hover:text-red-600">
                          <Icon icon="mynaui:trash-solid" className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {detail?.id === team.id && detail.members && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="mt-4 pt-4 hairline-t space-y-2">
                      {detail.members.map((m) => (
                        <div key={m.id} className="flex items-center gap-3">
                          <img src={`https://api.dicebear.com/7.x/beam/svg?seed=${encodeURIComponent(m.name || m.id)}`} alt={m.name || "Member"} className="w-8 h-8 rounded-full" />
                          <span className="text-sm font-medium" style={{ color: "var(--text-1)" }}>{m.name}</span>
                          <span className="pill text-xs">{m.role}</span>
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