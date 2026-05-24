import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp, staggerContainer, cardHover, buttonHover } from "../lib/motion-presets.js";
import { useEffect, useRef } from "react";

import MoodBackground from "../components/MoodBackground.jsx";
import Hero3D from "../components/Hero3D.jsx";
import ShimmerButton from "../components/effects/ShimmerButton.jsx";
import BorderBeam from "../components/effects/BorderBeam.jsx";
import Marquee from "../components/effects/Marquee.jsx";
import NumberTicker from "../components/effects/NumberTicker.jsx";
import Reveal from "../components/Reveal.jsx";
import StatCounter from "../components/StatCounter.jsx";
import MagneticCard from "../components/MagneticCard.jsx";
import Eyebrow from "../components/Eyebrow.jsx";
import DisplayHeading from "../components/DisplayHeading.jsx";
import PullQuote from "../components/PullQuote.jsx";
import SpotlightCard from "../components/SpotlightCard.jsx";
import PricingTier from "../components/PricingTier.jsx";
import TestimonialCard from "../components/TestimonialCard.jsx";
import FAQRow from "../components/FAQRow.jsx";
import PinnedSequence from "../components/PinnedSequence.jsx";
import Navbar from "../components/Navbar.jsx";
import BodyMechanicsSignature from "../components/BodyMechanicsSignature.jsx";
import { Link } from "react-router-dom";

const logos = [
  { name: "Nike", icon: "simple-icons:nike" },
  { name: "Adidas", icon: "simple-icons:adidas" },
  { name: "Under Armour", icon: "simple-icons:underarmour" },
  { name: "Puma", icon: "simple-icons:puma" },
  { name: "Strava", icon: "simple-icons:strava" },
];

const vaultCards = [
  {
    eyebrow: "01 — Motion Mapping",
    title: "Every stride tells a story",
    body: "Our sensors capture 200 data points per second across 12 body zones. You'll see exactly how you move — asymmetries, force patterns, joint angles — all visualized in a way that actually makes sense.",
    body2: "The more you train, the smarter your motion profile gets. KineticFit learns your unique biomechanical signature and uses it to fine-tune everything from shoe fit to compression zones.",
    image: "https://picsum.photos/seed/kf-motion/800/500",
  },
  {
    eyebrow: "02 — Adaptive Training",
    title: "Plans that move with you",
    body: "Your training plan isn't static. Our AI watches your motion data, recovery scores, and performance trends to adjust your workouts day by day. Feeling strong? It'll push you. Need rest? It knows.",
    body2: "Think of it as a coach who never sleeps, never guesses, and always has the data to back up the call.",
    image: "https://picsum.photos/seed/kf-training/800/500",
  },
  {
    eyebrow: "03 — Recovery Pulse",
    title: "Rest is part of the work",
    body: "Track sleep, HRV, soreness, and mood in one place. Our recovery engine synthesizes everything into a daily readiness score so you know exactly when to push and when to pull back.",
    body2: "Recovery isn't guesswork anymore. It's a signal — and KineticFit makes sure you hear it loud and clear.",
    image: "https://picsum.photos/seed/kf-recovery/800/500",
  },
  {
    eyebrow: "04 — Performance Grid",
    title: "Gear that fits your movement",
    body: "Based on your biomechanical profile, we recommend gear with custom compression zones, material compositions, and fit adjustments. Your shoes, your tights, your sleeves — all tuned to how you actually move.",
    body2: "No more generic sizing charts. KineticFit builds a gear profile as unique as your fingerprint.",
    image: "https://picsum.photos/seed/kf-gear/800/500",
  },
];

const features = [
  { icon: "solar:body-bold", title: "Motion Capture", desc: "200 data points per second across 12 body zones for complete biomechanical insight." },
  { icon: "solar:brain-bold", title: "AI Coach", desc: "Adaptive training plans that evolve with your performance, recovery, and goals." },
  { icon: "solar:heart-pulse-bold", title: "Recovery Engine", desc: "Synthesizes sleep, HRV, soreness, and mood into a daily readiness score." },
  { icon: "solar:shield-check-bold", title: "Injury Prevention", desc: "Detects asymmetries and overload patterns before they become problems." },
  { icon: "solar:running-bold", title: "Gear Fit", desc: "Custom compression zones and material tuned to your unique movement profile." },
  { icon: "solar:chart-bold", title: "Performance Grid", desc: "Unified dashboard tracking every metric that matters for your sport." },
];

const testimonials = [
  { name: "Alex Chen", role: "Marathon Runner", quote: "KineticFit changed how I think about training. The motion data is incredibly precise and the recovery insights saved me from a stress fracture.", seed: "Alex Chen" },
  { name: "Sarah Park", role: "CrossFit Athlete", quote: "The adaptive plans are a game-changer. It's like having a coach who actually understands my body's signals.", seed: "Sarah Park" },
  { name: "Marcus Johnson", role: "Trail Runner", quote: "The gear recommendations alone are worth it. Every piece fits like it was made for me — because it basically was.", seed: "Marcus Johnson" },
];

const faqs = [
  { q: "How does the motion capture work?", a: "Our lightweight sensors attach to key body zones and stream data to the KineticFit app. No lab required — just clip, calibrate, and move." },
  { q: "Is it only for runners?", a: "Not at all. KineticFit works for any movement-based sport: running, cycling, CrossFit, basketball, yoga, and more." },
  { q: "How accurate is the AI coaching?", a: "Our models are trained on millions of sessions and validated against sports science research. Accuracy improves the more you use it." },
  { q: "What about data privacy?", a: "Your data is encrypted end-to-end and never sold. You own it, you control it, period." },
];

const pricingPlans = [
  { name: "Starter", price: "Free", features: ["Basic motion tracking", "3 sessions/week", "Community access"], cta: "Get Started" },
  { name: "Pro", price: "$19/mo", features: ["Unlimited sessions", "AI coaching", "Recovery engine", "Gear recommendations"], cta: "Start Free Trial", popular: true },
  { name: "Team", price: "$49/mo", features: ["Everything in Pro", "Team dashboard", "Coach tools", "Priority support"], cta: "Contact Sales" },
];

export default function LandingPage() {
  const magneticRef = useRef(null);

  useEffect(() => {
    const el = magneticRef.current;
    if (!el) return;
    const handlePointerMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    };
    const handlePointerLeave = () => {
      el.style.transform = "translate(0px, 0px)";
    };
    el.addEventListener("pointermove", handlePointerMove);
    el.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      el.removeEventListener("pointermove", handlePointerMove);
      el.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".scroll-fade-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(180deg, #fef7f0 0%, #fdf0e6 100%)" }}>
      <Navbar />

      {/* ─── HERO ─── */}
      <section className="aurora-bg noise relative overflow-hidden min-h-[90vh] flex items-center justify-center">
        <MoodBackground />
        <div className="absolute inset-0 -z-10 pointer-events-none opacity-90">
          <Hero3D />
        </div>

        {/* Clay blobs */}
        <div className="clay-blob absolute top-16 left-[10%] w-32 h-32 rounded-full opacity-30 animate-float"
          style={{ background: "var(--brand-soft)", animationDuration: "7s" }} />
        <div className="clay-blob absolute top-32 right-[12%] w-24 h-24 rounded-full opacity-25 animate-float"
          style={{ background: "var(--accent-soft)", animationDuration: "9s", animationDelay: "1s" }} />
        <div className="clay-blob absolute bottom-24 left-[20%] w-20 h-20 rounded-full opacity-35 animate-float"
          style={{ background: "var(--brand-tint)", animationDuration: "5s", animationDelay: "2s" }} />
        <div className="clay-blob absolute bottom-16 right-[25%] w-28 h-28 rounded-full opacity-20 animate-float"
          style={{ background: "var(--accent-tint)", animationDuration: "8s", animationDelay: "0.5s" }} />

        <div className="relative z-10 text-center px-6 pt-24 pb-16 max-w-3xl mx-auto">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.div variants={fadeUp}>
              <Eyebrow icon={<Icon icon="mynaui:sparkles-solid" className="w-3.5 h-3.5" />} accent>
                Soft launch
              </Eyebrow>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-gradient text-5xl md:text-7xl font-extrabold mt-6 leading-[1.05] tracking-tight"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Gear that learns how you move
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-lg md:text-xl max-w-xl mx-auto leading-relaxed"
              style={{ color: "var(--text-2)" }}
            >
              KineticFit reads your biomechanics in real time and adapts your apparel for better performance, faster recovery, and fewer injuries.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <div ref={magneticRef} className="magnetic pulse-glow inline-block" style={{ transition: "transform 0.2s ease-out" }}>
                <ShimmerButton
                  background="var(--brand)"
                  shimmerColor="#ffffff"
                  className="btn-primary text-base px-8 py-3 rounded-full font-semibold"
                >
                  Get started →
                </ShimmerButton>
              </div>
              <motion.div {...buttonHover}>
                <a href="#vault" className="btn-secondary text-base px-8 py-3 rounded-full font-semibold inline-block">
                  See how it works
                </a>
              </motion.div>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-14 flex items-center justify-center gap-10 flex-wrap">
              <div className="text-center">
                <NumberTicker value={12847} className="count-up text-3xl font-bold text-gradient tabular-nums" data-counter="12847" />
                <p className="text-xs mt-1 font-medium" style={{ color: "var(--text-2)" }}>Athletes onboard</p>
              </div>
              <div className="text-center">
                <NumberTicker value={96} className="count-up text-3xl font-bold text-gradient tabular-nums" data-counter="96" />
                <span className="text-3xl font-bold text-gradient">%</span>
                <p className="text-xs mt-1 font-medium" style={{ color: "var(--text-2)" }}>Fit accuracy</p>
              </div>
              <div className="text-center">
                <NumberTicker value={340} className="count-up text-3xl font-bold text-gradient tabular-nums" data-counter="340" />
                <span className="text-3xl font-bold text-gradient">K</span>
                <p className="text-xs mt-1 font-medium" style={{ color: "var(--text-2)" }}>Sessions tracked</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── TRUSTED BY ─── */}
      <Reveal as="section" className="aurora-bg noise relative overflow-hidden py-12 px-6 scroll-fade-in">
        <p className="text-center text-xs uppercase tracking-[0.2em] font-medium mb-6" style={{ color: "var(--text-3)" }}>
          Trusted by athletes worldwide
        </p>
        <Marquee pauseOnHover className="max-w-4xl mx-auto">
          {logos.map((logo) => (
            <div key={logo.name} className="flex items-center justify-center mx-8 opacity-40 hover:opacity-70 transition-opacity">
              <Icon icon={logo.icon} className="w-10 h-10" style={{ color: "var(--text-2)" }} />
            </div>
          ))}
        </Marquee>
      </Reveal>

      {/* ─── FEATURES ─── */}
      <Reveal as="section" className="aurora-bg noise relative overflow-hidden py-24 px-6 scroll-fade-in">
        <div className="max-w-6xl mx-auto text-center">
          <Eyebrow>Features</Eyebrow>
          <DisplayHeading as="h2" className="text-gradient mt-4">
            Built for the way you move
          </DisplayHeading>
          <p className="mt-4 text-lg max-w-2xl mx-auto" style={{ color: "var(--text-2)" }}>
            Every feature is designed around biomechanics, not guesswork.
          </p>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {features.map((f, i) => (
            <motion.div key={i} variants={fadeUp}>
              <MagneticCard className="card p-6 h-full">
                <div className="pill inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-4" style={{ background: "var(--brand-soft)" }}>
                  <Icon icon={f.icon} className="w-6 h-6" style={{ color: "var(--brand)" }} />
                </div>
                <h3 className="text-lg font-bold" style={{ color: "var(--text-1)" }}>{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>{f.desc}</p>
              </MagneticCard>
            </motion.div>
          ))}
        </motion.div>
      </Reveal>

      {/* ─── VAULT / DEEP DIVE ─── */}
      <Reveal as="section" id="vault" className="aurora-bg noise relative overflow-hidden py-24 px-6 scroll-fade-in">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <Eyebrow>Deep Dive</Eyebrow>
          <DisplayHeading as="h2" className="text-gradient mt-4">
            How KineticFit works
          </DisplayHeading>
        </div>
        <PinnedSequence>
          {vaultCards.map((card, i) => (
            <div key={i} className="card p-8 md:p-12 max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <span className="pill text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--brand)" }}>{card.eyebrow}</span>
                  <h3 className="text-2xl md:text-3xl font-bold mt-3" style={{ color: "var(--text-1)" }}>{card.title}</h3>
                  <p className="mt-4 leading-relaxed" style={{ color: "var(--text-2)" }}>{card.body}</p>
                  <p className="mt-3 leading-relaxed" style={{ color: "var(--text-3)" }}>{card.body2}</p>
                </div>
                <div className="rounded-2xl overflow-hidden">
                  <img src={card.image} alt={card.title} className="w-full h-auto rounded-2xl" loading="lazy" />
                </div>
              </div>
            </div>
          ))}
        </PinnedSequence>
      </Reveal>

      {/* ─── STATS ─── */}
      <Reveal as="section" className="aurora-bg noise relative overflow-hidden py-24 px-6 scroll-fade-in">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <Eyebrow>By the Numbers</Eyebrow>
            <DisplayHeading as="h2" className="text-gradient mt-4">
              Performance at scale
            </DisplayHeading>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: 12847, label: "Athletes", suffix: "" },
              { value: 96, label: "Fit Accuracy", suffix: "%" },
              { value: 340, label: "Sessions", suffix: "K" },
              { value: 47, label: "Injury Reduction", suffix: "%" },
            ].map((stat, i) => (
              <div key={i} className="card p-6 text-center">
                <StatCounter value={stat.value} className="count-up text-3xl md:text-4xl font-bold text-gradient tabular-nums" data-counter={stat.value} />
                {stat.suffix && <span className="text-3xl md:text-4xl font-bold text-gradient">{stat.suffix}</span>}
                <p className="mt-2 text-sm font-medium" style={{ color: "var(--text-2)" }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* ─── TESTIMONIALS ─── */}
      <Reveal as="section" className="aurora-bg noise relative overflow-hidden py-24 px-6 scroll-fade-in">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <Eyebrow>Testimonials</Eyebrow>
          <DisplayHeading as="h2" className="text-gradient mt-4">
            Loved by athletes
          </DisplayHeading>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="card p-6 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={`https://api.dicebear.com/7.x/beam/svg?seed=${t.seed}`}
                    alt={t.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "var(--text-1)" }}>{t.name}</p>
                    <p className="text-xs" style={{ color: "var(--text-3)" }}>{t.role}</p>
                  </div>
                </div>
                <PullQuote className="flex-1 text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>
                  "{t.quote}"
                </PullQuote>
              </div>
            </motion.div>
          ))}
        </div>
      </Reveal>

      {/* ─── PRICING ─── */}
      <Reveal as="section" className="aurora-bg noise relative overflow-hidden py-24 px-6 scroll-fade-in">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <Eyebrow>Pricing</Eyebrow>
          <DisplayHeading as="h2" className="text-gradient mt-4">
            Simple, transparent pricing
          </DisplayHeading>
          <p className="mt-4 text-lg" style={{ color: "var(--text-2)" }}>Start free. Upgrade when you're ready.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className={`card p-8 h-full flex flex-col relative ${plan.popular ? "ring-2" : ""}`} style={plan.popular ? { borderColor: "var(--brand)" } : {}}>
                {plan.popular && (
                  <span className="pill absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-semibold px-3 py-1" style={{ background: "var(--brand)", color: "#fff" }}>
                    Most Popular
                  </span>
                )}
                {plan.popular && <BorderBeam />}
                <h3 className="text-xl font-bold" style={{ color: "var(--text-1)" }}>{plan.name}</h3>
                <p className="text-3xl font-extrabold mt-3 text-gradient">{plan.price}</p>
                <ul className="mt-6 space-y-3 flex-1">
                  {plan.features.map((f, fi) => (
                    <li key={fi} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-2)" }}>
                      <Icon icon="solar:check-circle-bold" className="w-4 h-4 flex-shrink-0" style={{ color: "var(--brand)" }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`mt-8 w-full py-3 rounded-full font-semibold text-sm ${plan.popular ? "btn-primary" : "btn-secondary"}`}>
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </Reveal>

      {/* ─── WILDCARD: Body Mechanics Visualizer ─── */}
      <Reveal as="section" className="aurora-bg noise relative overflow-hidden py-24 px-6 scroll-fade-in">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Eyebrow icon={<Icon icon="solar:body-bold" className="w-3.5 h-3.5" />} accent>
              Your Movement DNA
            </Eyebrow>
            <DisplayHeading as="h2" className="text-gradient mt-4">
              See your body in motion
            </DisplayHeading>
            <p className="mt-4 text-lg max-w-2xl mx-auto" style={{ color: "var(--text-2)" }}>
              Our signature biomechanical visualizer maps every joint, every force vector, every asymmetry — in real time.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="card p-8 md:p-12 relative"
          >
            <BorderBeam />
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <BodyMechanicsSignature />
              </div>
              <div className="space-y-6">
                {[
                  { zone: "Left Knee", load: 78, status: "Optimal" },
                  { zone: "Right Hip", load: 92, status: "High Load" },
                  { zone: "Core Stability", load: 85, status: "Strong" },
                  { zone: "Ankle Symmetry", load: 64, status: "Watch" },
                ].map((z, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="card p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold" style={{ color: "var(--text-1)" }}>{z.zone}</span>
                      <span className="pill text-xs px-2 py-0.5 font-medium">{z.status}</span>
                    </div>
                    <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "var(--brand-soft)" }}>
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: "var(--brand)" }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${z.load}%` }}
                        transition={{ duration: 1, delay: i * 0.15, ease: "easeOut" }}
                        viewport={{ once: true }}
                      />
                    </div>
                    <p className="text-right text-xs mt-1 font-medium tabular-nums" style={{ color: "var(--text-3)" }}>{z.load}%</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Reveal>

      {/* ─── FAQ ─── */}
      <Reveal as="section" className="aurora-bg noise relative overflow-hidden py-24 px-6 scroll-fade-in">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <Eyebrow>FAQ</Eyebrow>
            <DisplayHeading as="h2" className="text-gradient mt-4">
              Common questions
            </DisplayHeading>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FAQRow key={i} question={faq.q} answer={faq.a} className="card" />
            ))}
          </div>
        </div>
      </Reveal>

      {/* ─── FINAL CTA ─── */}
      <Reveal as="section" className="aurora-bg noise relative overflow-hidden py-24 px-6 scroll-fade-in">
        <div className="max-w-3xl mx-auto text-center">
          <DisplayHeading as="h2" className="text-gradient">
            Ready to move smarter?
          </DisplayHeading>
          <p className="mt-4 text-lg" style={{ color: "var(--text-2)" }}>
            Join thousands of athletes who train with precision, recover with confidence, and perform at their peak.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <ShimmerButton
              background="var(--brand)"
              shimmerColor="#ffffff"
              className="btn-primary magnetic pulse-glow text-base px-8 py-3 rounded-full font-semibold"
            >
              Start for free →
            </ShimmerButton>
            <Link to="/about" className="btn-secondary text-base px-8 py-3 rounded-full font-semibold inline-block">
              Learn more
            </Link>
          </div>
        </div>
      </Reveal>

      {/* ─── FOOTER ─── */}
      <footer className="py-12 px-6 text-center" style={{ color: "var(--text-3)" }}>
        <p className="text-sm">© 2024 KineticFit. All rights reserved.</p>
        <div className="mt-4 flex items-center justify-center gap-6">
          <a href="#" className="text-sm hover:underline" style={{ color: "var(--text-2)" }}>Privacy</a>
          <a href="#" className="text-sm hover:underline" style={{ color: "var(--text-2)" }}>Terms</a>
          <a href="#" className="text-sm hover:underline" style={{ color: "var(--text-2)" }}>Contact</a>
        </div>
      </footer>
    </div>
  );
}