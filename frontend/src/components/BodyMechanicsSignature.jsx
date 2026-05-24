import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer } from "../lib/motion-presets.js";
import Reveal from "./Reveal.jsx";
import Eyebrow from "./Eyebrow.jsx";
import DisplayHeading from "./DisplayHeading.jsx";

const bodyZones = [
  { id: "shoulders", label: "Shoulders", icon: "mynaui:arrow-up-solid", x: "50%", y: "12%", compression: "Medium", insight: "Your left shoulder shows 8% more rotation during sprints. Asymmetric compression helps balance load." },
  { id: "core", label: "Core", icon: "mynaui:shield-check-solid", x: "50%", y: "32%", compression: "High", insight: "Core engagement peaks at 94% during intervals. Reinforced panels support your natural bracing pattern." },
  { id: "quads", label: "Quads", icon: "mynaui:chart-bar-solid", x: "38%", y: "55%", compression: "High", insight: "Peak quad force of 1,840N during acceleration. Graduated compression reduces micro-vibration by 23%." },
  { id: "calves", label: "Calves", icon: "mynaui:rocket-solid", x: "42%", y: "78%", compression: "Medium-High", insight: "Stride symmetry at 96.2%. Calf sleeves tuned to your push-off angle for better energy return." },
];

export default function BodyMechanicsSignature() {
  const [activeZone, setActiveZone] = useState(null);
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, margin: "-15%" });

  const active = bodyZones.find((z) => z.id === activeZone) || null;

  return (
    <Reveal as="section" className="aurora-bg noise relative overflow-hidden py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={containerRef}>
        <div className="text-center mb-16">
          <Eyebrow accent>Motion Mapping</Eyebrow>
          <DisplayHeading level={2} accent="last">
            Your body, decoded
          </DisplayHeading>
          <p className="mt-4 max-w-lg mx-auto text-base" style={{ color: "var(--text-2)" }}>
            Tap each zone to see how KineticFit reads your biomechanics and adapts compression in real time.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Body silhouette with interactive zones */}
          <motion.div variants={fadeUp} className="relative mx-auto w-64 h-[420px]">
            {/* Silhouette shape */}
            <div
              className="absolute inset-0 rounded-[3rem]"
              style={{
                background: "linear-gradient(180deg, var(--brand-soft) 0%, var(--accent-soft) 100%)",
                boxShadow: "8px 8px 24px rgba(0,0,0,0.08), -4px -4px 16px rgba(255,255,255,0.9), inset 0 1px 0 rgba(255,255,255,0.6)",
              }}
            />
            {/* Head */}
            <div
              className="absolute w-16 h-16 rounded-full left-1/2 -translate-x-1/2 -top-3"
              style={{
                background: "var(--surface)",
                boxShadow: "4px 4px 12px rgba(0,0,0,0.06), -2px -2px 8px rgba(255,255,255,0.8), inset 0 1px 0 rgba(255,255,255,0.5)",
              }}
            />

            {/* Interactive zones */}
            {bodyZones.map((zone, i) => (
              <motion.button
                key={zone.id}
                onClick={() => setActiveZone(activeZone === zone.id ? null : zone.id)}
                className="absolute w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                style={{
                  left: zone.x,
                  top: zone.y,
                  transform: "translate(-50%, -50%)",
                  background: activeZone === zone.id ? "var(--brand)" : "var(--surface)",
                  color: activeZone === zone.id ? "white" : "var(--brand)",
                  boxShadow: activeZone === zone.id
                    ? "0 4px 16px var(--brand-glow)"
                    : "3px 3px 8px rgba(0,0,0,0.08), -2px -2px 6px rgba(255,255,255,0.9)",
                  transition: "all var(--dur-base) var(--ease-hover)",
                }}
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: 0.3 + i * 0.12, type: "spring", stiffness: 400, damping: 15 }}
                whileTap={{ scale: 0.9, y: 2 }}
              >
                <Icon icon={zone.icon} className="w-5 h-5" />
              </motion.button>
            ))}

            {/* Pulse rings on active */}
            {activeZone && (() => {
              const z = bodyZones.find((b) => b.id === activeZone);
              return (
                <motion.div
                  className="absolute w-14 h-14 rounded-full pointer-events-none"
                  style={{
                    left: z.x,
                    top: z.y,
                    transform: "translate(-50%, -50%)",
                    border: "2px solid var(--brand)",
                    opacity: 0.3,
                  }}
                  animate={{ scale: [1, 1.8], opacity: [0.4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              );
            })()}
          </motion.div>

          {/* Info panel */}
          <motion.div variants={fadeUp} className="space-y-4">
            {active ? (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32 }}
                className="card p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center"
                    style={{ background: "var(--brand-soft)", color: "var(--brand)" }}
                  >
                    <Icon icon={active.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg" style={{ color: "var(--text-1)" }}>{active.label}</h3>
                    <span className="pill text-xs">{active.compression} Compression</span>
                  </div>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>
                  {active.insight}
                </p>
                <div className="flex items-center gap-2">
                  <div className="h-2 flex-1 rounded-full overflow-hidden" style={{ background: "var(--surface-2)" }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: "var(--brand)" }}
                      initial={{ width: 0 }}
                      animate={{ width: active.compression === "High" ? "88%" : active.compression === "Medium-High" ? "72%" : "55%" }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                  </div>
                  <span className="text-xs font-medium" style={{ color: "var(--text-2)" }}>
                    Fit score
                  </span>
                </div>
              </motion.div>
            ) : (
              <div className="card p-6 text-center" style={{ color: "var(--text-2)" }}>
                <Icon icon="mynaui:hand-pointer-solid" className="w-8 h-8 mx-auto mb-3 opacity-50" />
                <p className="text-sm">Tap a zone on the body to see your biomechanical insights</p>
              </div>
            )}

            {/* Zone list */}
            <div className="grid grid-cols-2 gap-2">
              {bodyZones.map((zone) => (
                <button
                  key={zone.id}
                  onClick={() => setActiveZone(zone.id)}
                  className="card p-3 flex items-center gap-2 text-left cursor-pointer"
                  style={{
                    borderColor: activeZone === zone.id ? "var(--brand)" : "transparent",
                    borderWidth: "2px",
                    borderStyle: "solid",
                  }}
                >
                  <Icon icon={zone.icon} className="w-4 h-4" style={{ color: "var(--brand)" }} />
                  <span className="text-sm font-medium" style={{ color: "var(--text-1)" }}>{zone.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Reveal>
  );
}