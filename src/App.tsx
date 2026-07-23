import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  BrainCircuit,
  CarFront,
  CheckCircle2,
  CloudUpload,
  Compass,
  Fingerprint,
  Github,
  Globe2,
  Languages,
  LayoutDashboard,
  Linkedin,
  Mail,
  Menu,
  Play,
  Radar,
  ShieldCheck,
  Sparkles,
  TimerReset,
  UsersRound,
  Waves,
  X,
} from "lucide-react";

import { DashboardScene } from "./components/marketing/DashboardScene";
import { LiveTripDemo } from "./components/marketing/LiveTripDemo";
import { PhoneScene } from "./components/marketing/PhoneScene";
import { AnimatedCounter } from "./components/ui/AnimatedCounter";
import { MagneticButton } from "./components/ui/MagneticButton";
import { SectionTitle } from "./components/ui/SectionTitle";
import { TiltCard } from "./components/ui/TiltCard";
import { driverFeatures, faqs, navLinks, plans, processSteps, testimonials, trustPillars } from "./data/siteContent";

const featureIcons = {
  tracking: TimerReset,
  sensors: Radar,
  score: ShieldCheck,
  reasons: Fingerprint,
  events: Activity,
  history: Compass,
  languages: Languages,
  review: LayoutDashboard,
} as const;

const processIcons = [Play, Radar, CloudUpload, BrainCircuit, ShieldCheck];

const stats = [
  { value: 27, suffix: "", label: "Pilot trips captured during the first week of testing", decimals: 0 },
  { value: 6, suffix: "", label: "Early drivers using the trip flow and score feedback", decimals: 0 },
  { value: 2, suffix: "", label: "Admin reviewers testing flagged-trip workflows", decimals: 0 },
  { value: 3, suffix: "", label: "Core driving event types already surfaced in the product", decimals: 0 },
];

const technologyCards = [
  {
    title: "ML + rule-based scoring",
    copy: "The platform balances predictive modeling with rule logic so safety output stays both intelligent and explainable.",
  },
  {
    title: "Confidence-aware decisions",
    copy: "Every trip result includes a confidence signal so teams know when to trust automation and when to review more closely.",
  },
  {
    title: "Event detection that tells the story",
    copy: "Hard braking, turning, unstable motion, and route context turn raw sensor streams into operationally useful insight.",
  },
];

const brandName = "Drive Pulse";
const brandTagline = "Driver Intelligence";
const downloadHref = "/drivepulse.apk";
const dashboardHref = "#fleet-admin";

export default function App() {
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -60]);
  const haloScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.2]);
  const memoizedStats = useMemo(() => stats, []);
  const mobileNavRef = useRef<HTMLDivElement | null>(null);

  // Parallax orbs: drift horizontally with scroll
  const orbLeftX = useTransform(scrollYProgress, [0, 0.4], [0, -30]);
  const orbRightX = useTransform(scrollYProgress, [0, 0.4], [0, 20]);

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute left-[-12rem] top-[-8rem] h-[32rem] w-[32rem] rounded-full bg-sky/20 blur-[120px]"
          style={{ scale: haloScale, x: orbLeftX }}
        />
        <motion.div
          className="absolute right-[-10rem] top-[18rem] h-[30rem] w-[30rem] rounded-full bg-aqua/12 blur-[140px]"
          style={{ scale: haloScale, x: orbRightX }}
        />
        <motion.div
          className="absolute bottom-[-12rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-lime/12 blur-[140px]"
          style={{ x: orbLeftX }}
        />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/8 bg-ink/70 backdrop-blur-xl">
        <div className="section-shell flex items-center justify-between py-4">
          <a href="#top" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl border border-sky/20 bg-sky/10">
              <CarFront className="h-5 w-5 text-sky" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-white">{brandName}</p>
              <p className="text-xs uppercase tracking-[0.18em] text-mist">{brandTagline}</p>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="text-sm text-mist transition hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <div className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-mist">
              EN / AM / OM
            </div>
            <MagneticButton href={downloadHref} download="drivepulse.apk" className="hidden md:inline-flex">
              Download App
            </MagneticButton>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="flex items-center justify-center lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-6 w-6 text-white" />
          </button>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileNavOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-ink/80 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileNavOpen(false)}
            />
            <motion.div
              ref={mobileNavRef}
              className="fixed right-0 top-0 z-50 flex h-full w-72 flex-col gap-6 border-l border-white/10 bg-slate/95 p-6 backdrop-blur-xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
            >
              <div className="flex items-center justify-between">
                <p className="font-display text-lg font-semibold text-white">Navigation</p>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white"
                  aria-label="Close navigation menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileNavOpen(false)}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-mist transition hover:border-sky/20 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-3 border-t border-white/10 pt-6">
                <div className="rounded-full border border-white/10 px-4 py-2 text-center text-xs uppercase tracking-[0.2em] text-mist">
                  EN / AM / OM
                </div>
                <MagneticButton href={downloadHref} download="drivepulse.apk" className="w-full justify-center">
                  Download App
                </MagneticButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main id="top">
        <section className="section-shell relative pt-16 sm:pt-20 lg:pt-24">
          <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="eyebrow">
                <Sparkles className="h-3.5 w-3.5" />
                AI-powered road safety intelligence
              </span>
              <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[0.98] text-white sm:text-6xl lg:text-7xl">
                Drive smarter. <span className="text-gradient">Stay safer.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-mist sm:text-xl">
                {brandName} turns live phone sensor data into trip scores, risk analysis, and coaching-ready insight for
                drivers, fleet teams, and safety partners.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <MagneticButton href={downloadHref} download="drivepulse.apk">Download App</MagneticButton>
                <MagneticButton href={dashboardHref} variant="secondary">
                  View Dashboard
                </MagneticButton>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 text-sm text-mist">
                <div className="rounded-full border border-lime/20 bg-lime/10 px-4 py-2 text-lime">
                  Hosted backend available on Render
                </div>
                <div className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
                  Android APK download lives on this site
                </div>
                <div className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
                  Web experience included for browser demos
                </div>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {trustPillars.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-lime" />
                    <p className="text-sm leading-6 text-mist">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                {[
                  ["Trip scores", "Delivered with confidence bands and human-readable reasons"],
                  ["Fleet review", "Flagged trips, human labeling, driver history"],
                  ["Languages", "English, Amharic, and Oromo"],
                ].map(([title, copy]) => (
                  <div key={title}>
                    <p className="font-display text-lg text-white">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-mist">{copy}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div style={{ y: heroY }} className="relative">
              <PhoneScene />
            </motion.div>
          </div>
        </section>

        <section className="section-shell py-24 sm:py-28">
          <SectionTitle
            eyebrow="How It Works"
            title="A live sensor-to-insight pipeline that feels effortless"
            copy="From trip start to final risk review, the flow stays understandable for drivers and rich enough for operations teams."
            align="center"
          />

          <div className="relative mt-16">
            <div className="absolute left-[8%] right-[8%] top-10 hidden h-px bg-gradient-to-r from-transparent via-sky/35 to-transparent lg:block" />
            <div className="grid gap-5 lg:grid-cols-5">
              {processSteps.map((step, index) => {
                const Icon = processIcons[index];
                return (
                  <motion.div
                    key={step.step}
                    className="glass-panel relative rounded-[28px] p-5"
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ delay: index * 0.08, duration: 0.55 }}
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <span className="font-display text-2xl text-white/25">{step.step}</span>
                      <div className="grid h-11 w-11 place-items-center rounded-2xl border border-sky/20 bg-sky/10 text-sky">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white">{step.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-mist">{step.copy}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="driver-features" className="section-shell py-24 sm:py-28">
          <SectionTitle
            eyebrow="Driver Features"
            title="A driver experience that feels calm, real-time, and deeply informative"
            copy="Every surface is designed to make sensor-rich safety data feel approachable, actionable, and trustworthy."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {driverFeatures.map((feature, index) => {
              const Icon = featureIcons[feature.key as keyof typeof featureIcons];
              return (
                <motion.div
                  key={feature.key}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.06, duration: 0.55 }}
                >
                  <TiltCard className="h-full p-5" glow={index % 2 === 0 ? "rgba(94, 234, 212, 0.24)" : "rgba(125, 211, 252, 0.28)"}>
                    <div className="flex h-full flex-col">
                      <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-sky">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-6 font-display text-xl font-semibold text-white">{feature.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-mist">{feature.copy}</p>
                      <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-white/80">
                        {feature.detail}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="fleet-admin" className="section-shell py-24 sm:py-28">
          <div className="grid gap-10 xl:grid-cols-[0.48fr_0.52fr] xl:items-start">
            <div>
              <SectionTitle
                eyebrow="Admin / Fleet Management"
                title="Oversight for fleets without turning safety into noise"
                copy="The admin side is built for review speed, driver visibility, and trust. It helps teams spot risk faster while keeping access intentionally controlled."
              />

              <div className="mt-8 space-y-4">
                {[
                  "Regular sign-up creates driver accounts for field use.",
                  "Fleet tools only unlock for users whose backend role is already set to admin.",
                  "Reviewers can inspect scores, events, predictions, labels, driver history, and risk distribution from one place.",
                ].map((line) => (
                  <div key={line} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-lime" />
                    <p className="text-sm leading-6 text-mist">{line}</p>
                  </div>
                ))}
              </div>
            </div>

            <DashboardScene />
          </div>
        </section>

        <section id="technology" className="section-shell py-24 sm:py-28">
          <div className="grid gap-10 xl:grid-cols-[0.56fr_0.44fr]">
            <div>
              <SectionTitle
                eyebrow="AI Insights"
                title="Explainable intelligence, not just a number"
                copy={`${brandName} connects signal capture, event generation, confidence scoring, and rule-aware interpretation so results stay useful in the real world.`}
              />

              <TiltCard className="mt-10 overflow-hidden p-6" glow="rgba(199, 243, 107, 0.22)">
                <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
                  <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-mist">Safety review pipeline</p>
                    <div className="mt-6 rounded-[24px] border border-white/10 bg-slate/80 p-4">
                      <div className="grid gap-3">
                        {[
                          ["Sensor batches", "Trip samples arrive from the mobile app in bursts while the trip is active."],
                          ["Generated events", "The backend turns spikes and instability into named events such as unstable motion."],
                          ["Score + confidence", "The finalized trip stores score, risk level, confidence, and reasons together."],
                          ["Human review", "Admins open the trip route, inspect events on the map, and confirm the safety story."],
                        ].map(([title, copy], index) => (
                          <motion.div
                            key={title}
                            className="rounded-[20px] border border-white/10 bg-[#13263a] p-4"
                            initial={{ opacity: 0, x: -12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08, duration: 0.4 }}
                          >
                            <div className="flex items-start gap-3">
                              <div className="mt-1 h-2.5 w-2.5 rounded-full bg-sky" />
                              <div>
                                <p className="font-semibold text-white">{title}</p>
                                <p className="mt-2 text-sm leading-6 text-mist">{copy}</p>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {technologyCards.map((card) => (
                      <div key={card.title} className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
                        <h3 className="font-display text-xl font-semibold text-white">{card.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-mist">{card.copy}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </div>

            <div className="space-y-5">
              <TiltCard className="p-5" glow="rgba(125, 211, 252, 0.2)">
                <p className="text-xs uppercase tracking-[0.2em] text-mist">Technology stack</p>
                <div className="mt-5 grid gap-3">
                  {[
                    { icon: Radar, title: "Real-time mobile sensors", text: "GPS, accelerometer, and gyroscope sampling during a live trip." },
                    { icon: BrainCircuit, title: "Risk inference", text: "Predictive scoring plus rule checks to increase explainability." },
                    { icon: Globe2, title: "Operational visibility", text: "Role-based dashboards, review queues, and fleet analytics." },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                        <div className="flex items-center gap-3">
                          <Icon className="h-5 w-5 text-sky" />
                          <p className="font-semibold text-white">{item.title}</p>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-mist">{item.text}</p>
                      </div>
                    );
                  })}
                </div>
              </TiltCard>

              <TiltCard className="p-5" glow="rgba(94, 234, 212, 0.18)">
                <p className="text-xs uppercase tracking-[0.2em] text-mist">Model output snapshot</p>
                <div className="mt-5 rounded-[26px] border border-white/10 bg-slate/80 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-4xl text-white">0.89</p>
                      <p className="mt-1 text-sm text-mist">confidence band: high</p>
                    </div>
                    <div className="rounded-full border border-lime/20 bg-lime/10 px-3 py-1 text-xs text-lime">low risk</div>
                  </div>
                  <div className="mt-5 space-y-3">
                    {["Stable speed profile", "Limited harsh braking pattern", "Route behavior remained controlled"].map((item) => (
                      <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-mist">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        <section className="section-shell py-24 sm:py-28">
          <SectionTitle
            eyebrow="Live Demo"
            title="Visualize what happened, when it happened, and why it mattered"
            copy="This simulated trip playback shows how the system can highlight motion events dynamically, track progress, and deliver readable analysis at the end of a route."
          />
          <div className="mt-14">
            <LiveTripDemo />
          </div>
        </section>

        <section className="section-shell py-24 sm:py-28">
          <SectionTitle
            eyebrow="Early Traction"
            title="Small numbers, real product learning"
            copy="The app is still very early, so this section reflects realistic first-week traction instead of inflated launch metrics."
            align="center"
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {memoizedStats.map((stat) => (
              <AnimatedCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                decimals={stat.decimals}
              />
            ))}
          </div>
        </section>

        <section className="section-shell py-24 sm:py-28">
          <SectionTitle
            eyebrow="Testimonials"
            title="Early feedback from real-world style users"
            copy={`${brandName} is still in its early stage, so these quotes are framed as pilot and first-impression feedback rather than mature enterprise case studies.`}
            align="center"
          />

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.08, duration: 0.55 }}
              >
                <TiltCard className="h-full p-5" glow="rgba(125, 211, 252, 0.2)">
                  <p className="text-base leading-8 text-white/90">"{testimonial.quote}"</p>
                  <div className="mt-8 border-t border-white/10 pt-5">
                    <p className="font-display text-lg text-white">{testimonial.name}</p>
                    <p className="mt-1 text-sm text-mist">{testimonial.role}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="plans" className="section-shell py-24 sm:py-28">
          <SectionTitle
            eyebrow="Use Cases"
            title="Choose the rollout that fits your safety program"
            copy="The platform works for personal drivers who want coaching and for fleets that need oversight, labeling, and driver management."
          />

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08, duration: 0.55 }}
              >
                <TiltCard className="h-full p-6" glow={index === 0 ? "rgba(125, 211, 252, 0.24)" : "rgba(199, 243, 107, 0.2)"}>
                  <div className={`rounded-[28px] border border-white/10 bg-gradient-to-br ${plan.accent} p-6`}>
                    <p className="text-xs uppercase tracking-[0.2em] text-mist">{plan.price}</p>
                    <h3 className="mt-3 font-display text-3xl font-semibold text-white">{plan.title}</h3>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-white/80">{plan.copy}</p>

                    <div className="mt-6 grid gap-3">
                      {plan.bullets.map((bullet) => (
                        <div key={bullet} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate/70 px-4 py-3">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                          <span className="text-sm text-white/85">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="faq" className="section-shell py-24 sm:py-28">
          <SectionTitle
            eyebrow="FAQ"
            title="Questions teams ask before rollout"
            copy="The answers below reflect the real behavior of the product and its current account model."
          />

          <div className="mt-14 space-y-4">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <motion.button
                  key={item.question}
                  className="glass-panel w-full rounded-[28px] p-5 text-left"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.05, duration: 0.45 }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-xl text-white">{item.question}</h3>
                    <div className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-sky">
                      {isOpen ? "-" : "+"}
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, height: 0, y: -4 }}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -4 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden pr-12 pt-4 text-sm leading-7 text-mist"
                      >
                        {item.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </section>

        <section id="final-cta" className="section-shell py-24 sm:py-28">
          <div className="glass-panel relative overflow-hidden rounded-[40px] p-8 sm:p-10 lg:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(125,211,252,0.16),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(199,243,107,0.14),transparent_24%)]" />
            <div className="relative z-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <span className="eyebrow">Launch the safer driving experience</span>
                <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
                  Turn every trip into a clearer safety decision.
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-mist">
                  Use {brandName} to collect better signal data, coach drivers with confidence, and give fleet teams the
                  visibility they need without sacrificing simplicity.
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-mist">
                  The hosted backend is live for browser demos, and the site continues to provide the packaged Android APK
                  for direct installs during pilot testing.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <MagneticButton href={downloadHref} download="drivepulse.apk">Download App</MagneticButton>
                  <MagneticButton href={dashboardHref} variant="secondary">
                    Explore Admin View
                  </MagneticButton>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Radar, title: "Sensor-rich capture", text: "Live GPS, accelerometer, and gyroscope collection during active trips." },
                  { icon: BrainCircuit, title: "AI safety scoring", text: "Confidence-aware predictions and readable risk reasoning for every finalized trip." },
                  { icon: UsersRound, title: "Fleet visibility", text: "Role-based dashboards, review labels, driver history, and oversight at scale." },
                  { icon: Languages, title: "Local adoption", text: "English, Amharic, and Oromo support help teams roll out safely and confidently." },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
                      <Icon className="h-5 w-5 text-lime" />
                      <h3 className="mt-4 font-display text-xl text-white">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-mist">{item.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="section-shell border-t border-white/8 py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl border border-sky/20 bg-sky/10">
              <CarFront className="h-5 w-5 text-sky" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-white">{brandName}</p>
              <p className="text-sm text-mist">Premium driver intelligence for safer roads and smarter fleets.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-mist">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="transition hover:text-white">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {[
              { icon: Mail, label: "Email", href: "mailto:sofoniaskidus@gmail.com" },
              { icon: Github, label: "GitHub", href: "https://github.com/Kidus-Sofonias" },
              { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/kidus-sofonias-149750375" },
              { icon: Waves, label: "Language", href: "#top" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  target={item.label === "Language" ? undefined : "_blank"}
                  rel={item.label === "Language" ? undefined : "noreferrer"}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-mist transition hover:border-sky/30 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
            <a
              href="mailto:sofoniaskidus@gmail.com"
              className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-mist transition hover:border-sky/30 hover:text-white"
            >
              sofoniaskidus@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
