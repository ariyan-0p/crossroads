import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCheckCircle,
  FiShield,
  FiUsers,
  FiTruck,
  FiAward,
  FiTarget,
  FiGlobe,
  FiSend,
} from "react-icons/fi";
import SectionHeading from "../components/common/SectionHeading";
import AnimatedCard from "../components/common/AnimatedCard";
import {
  hero,
  companyIntro,
  productCategories,
  whyChooseUs,
  qualityFlow,
  approachSteps,
  values,
  contactDetails,
  registrations,
  partnerCertifications,
} from "../data/siteContent";

const whyIcons = [FiShield, FiUsers, FiTruck, FiAward, FiTarget, FiGlobe];
const valueIcons = [FiShield, FiCheckCircle, FiGlobe, FiAward];

const emptyForm = { fullName: "", companyName: "", email: "", phone: "", quantity: "", message: "" };

export default function HomePage({ onNavigate }) {
  const [form, setForm] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (name, value) => setForm((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.message) return;
    setSubmitted(true);
    setForm(emptyForm);
  };

  const inputClass =
    "w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-dark-card border border-gray-200 dark:border-dark-border text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all";

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="hero-mesh relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden">
        <div className="absolute top-32 right-10 w-72 h-72 bg-brand-400/10 rounded-full blur-3xl animate-float pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-56 h-56 bg-accent/10 rounded-full blur-3xl pointer-events-none" style={{ animationDelay: "2s" }} />

        <div className="mx-auto max-w-7xl px-5 md:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400 text-sm font-semibold mb-6">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                {hero.eyebrow}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-800 dark:text-white leading-[1.1] tracking-tight">
                {hero.title.split(".")[0]}.
                <span className="text-brand-600 dark:text-brand-400"> {hero.title.split(".").slice(1).join(".")}</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">{hero.description}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate("Contact")}
                  className="group relative px-8 py-3.5 bg-brand-600 text-white font-semibold rounded-full hover:bg-brand-700 transition-all duration-200 hover:shadow-xl hover:shadow-brand-600/25 active:scale-95 flex items-center gap-2"
                >
                  {hero.primaryCta.label}
                  <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => onNavigate("Quality")}
                  className="px-8 py-3.5 border-2 border-brand-200 dark:border-dark-border text-brand-600 dark:text-brand-400 font-semibold rounded-full hover:bg-brand-50 dark:hover:bg-brand-400/5 hover:border-brand-300 transition-all duration-200 active:scale-95"
                >
                  {hero.secondaryCta.label}
                </button>
              </div>
            </motion.div>

            {/* Stats panel */}
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="relative">
              <div className="bg-white dark:bg-dark-surface rounded-3xl shadow-2xl shadow-brand-600/10 dark:shadow-black/30 border border-brand-100 dark:border-dark-border p-8 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-400 dark:text-gray-500 mb-6">Execution Snapshot</p>
                <div className="space-y-6">
                  {hero.stats.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.15 }}
                      className="flex items-center gap-4 p-4 rounded-2xl bg-brand-50/60 dark:bg-dark-card border border-brand-100/60 dark:border-dark-border"
                    >
                      <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center text-white shrink-0">
                        <span className="text-lg font-bold">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-500">{stat.label}</p>
                        <p className="text-brand-800 dark:text-white font-bold text-lg">{stat.value}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute -bottom-5 -left-5 bg-white dark:bg-dark-surface rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3 border border-brand-100 dark:border-dark-border"
              >
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <FiCheckCircle className="text-accent text-lg" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-500">Export Ready</p>
                  <p className="text-sm font-bold text-brand-800 dark:text-white">IEC Registered</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Trust badges */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mt-20 pt-10 border-t border-brand-100 dark:border-dark-border">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-600 text-center mb-6">Registrations & Compliance</p>
            <div className="flex flex-wrap justify-center gap-4">
              {[...registrations, ...partnerCertifications.slice(0, 3)].map((item) => (
                <span key={item} className="px-5 py-2 rounded-full bg-white dark:bg-dark-card border border-brand-100 dark:border-dark-border text-brand-600 dark:text-brand-400 text-sm font-medium shadow-sm">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── COMPANY INTRO ─── */}
      <section className="py-24 bg-white dark:bg-dark-bg">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <SectionHeading eyebrow="Who We Are" title={companyIntro.heading} description={companyIntro.body[0]} />
            <AnimatedCard delay={0.2}>
              <div className="space-y-5">
                {companyIntro.body.slice(1).map((p, i) => (
                  <p key={i} className="text-gray-600 dark:text-gray-400 leading-relaxed">{p}</p>
                ))}
                <button onClick={() => onNavigate("About")} className="group inline-flex items-center gap-2 text-brand-600 dark:text-brand-400 font-semibold hover:gap-3 transition-all mt-2">
                  Learn more about us
                  <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* ─── PRODUCTS ─── */}
      <section className="py-24 bg-brand-50/40 dark:bg-dark-surface">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Product Categories" title="Apparel categories built for global buyers" description="Programs coordinated through vetted manufacturing partners with export-focused quality control." center />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productCategories.map((cat, i) => (
              <AnimatedCard key={cat.title} delay={i * 0.1}>
                <div className="group relative bg-white dark:bg-dark-card rounded-2xl p-7 border border-brand-100 dark:border-dark-border hover:border-brand-300 dark:hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/8 dark:hover:shadow-black/20 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform">
                    <span className="text-lg font-bold">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="text-xl font-bold text-brand-800 dark:text-white mb-3">{cat.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed flex-1">{cat.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {cat.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400 text-xs font-medium border border-brand-100 dark:border-brand-400/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button onClick={() => onNavigate("Products")} className="group inline-flex items-center gap-2 px-7 py-3 border-2 border-brand-600 dark:border-brand-400 text-brand-600 dark:text-brand-400 font-semibold rounded-full hover:bg-brand-600 hover:text-white dark:hover:bg-brand-400 dark:hover:text-dark-bg transition-all duration-200">
              View All Products
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="py-24 bg-white dark:bg-dark-bg">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Why Choose Us" title="A more structured way to source from India" description="Process discipline, accountability, and transparency from inquiry to shipment." center />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((point, i) => {
              const Icon = whyIcons[i] || FiCheckCircle;
              return (
                <AnimatedCard key={point.title} delay={i * 0.08}>
                  <div className="group relative p-7 rounded-2xl border border-gray-100 dark:border-dark-border bg-white dark:bg-dark-card hover:bg-brand-50/40 dark:hover:bg-dark-border/50 hover:border-brand-200 dark:hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg h-full">
                    <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-lg font-bold text-brand-800 dark:text-white mb-2">{point.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{point.description}</p>
                  </div>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── QUALITY FLOW ─── */}
      <section className="py-24 hero-mesh-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-800/50 to-transparent pointer-events-none" />
        <div className="mx-auto max-w-7xl px-5 md:px-8 relative z-10">
          <SectionHeading eyebrow="Quality & Compliance" title="Discipline at each stage before shipment" description="Every order follows a defined flow and moves forward only after checkpoints are cleared." center light />
          <div className="mt-16 flex flex-wrap justify-center gap-4 md:gap-0">
            {qualityFlow.map((step, i) => (
              <AnimatedCard key={step} delay={i * 0.1}>
                <div className="flex items-center">
                  <div className="relative flex flex-col items-center text-center px-6 py-4">
                    <div className="w-14 h-14 rounded-full bg-white/10 border-2 border-brand-400 flex items-center justify-center text-white font-bold text-lg mb-3 backdrop-blur-sm">
                      {i + 1}
                    </div>
                    <p className="text-white text-sm font-medium max-w-[120px]">{step}</p>
                  </div>
                  {i < qualityFlow.length - 1 && (
                    <div className="hidden md:block w-12 h-0.5 bg-gradient-to-r from-brand-400 to-brand-300 mt-[-24px]" />
                  )}
                </div>
              </AnimatedCard>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button onClick={() => onNavigate("Quality")} className="group inline-flex items-center gap-2 px-7 py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition-all">
              View Full Quality Framework
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* ─── EXPORT APPROACH ─── */}
      <section className="py-24 bg-white dark:bg-dark-bg">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Our Process" title="Five integrated stages, one point of contact" description="A structured execution model that keeps planning, production, and shipment aligned." center />
          <div className="mt-16 relative">
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-brand-100 dark:bg-dark-border -translate-x-1/2" />
            <div className="space-y-12 lg:space-y-0">
              {approachSteps.map((step, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <AnimatedCard key={step.title} delay={i * 0.12}>
                    <div className={`relative lg:grid lg:grid-cols-2 lg:gap-16 ${i > 0 ? "lg:mt-[-40px]" : ""}`}>
                      <div className="hidden lg:flex absolute left-1/2 top-8 -translate-x-1/2 z-10 w-10 h-10 rounded-full bg-brand-600 items-center justify-center text-white font-bold text-sm shadow-lg shadow-brand-600/30">
                        {i + 1}
                      </div>
                      {isLeft ? (
                        <>
                          <div className="lg:text-right lg:pr-16 pb-8 lg:pb-16">
                            <div className="inline-flex lg:hidden items-center justify-center w-10 h-10 rounded-full bg-brand-600 text-white font-bold text-sm mb-4">{i + 1}</div>
                            <h3 className="text-xl font-bold text-brand-800 dark:text-white mb-2">{step.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{step.detail}</p>
                          </div>
                          <div className="hidden lg:block" />
                        </>
                      ) : (
                        <>
                          <div className="hidden lg:block" />
                          <div className="lg:pl-16 pb-8 lg:pb-16">
                            <div className="inline-flex lg:hidden items-center justify-center w-10 h-10 rounded-full bg-brand-600 text-white font-bold text-sm mb-4">{i + 1}</div>
                            <h3 className="text-xl font-bold text-brand-800 dark:text-white mb-2">{step.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{step.detail}</p>
                          </div>
                        </>
                      )}
                    </div>
                  </AnimatedCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── VALUES ─── */}
      <section className="py-24 bg-brand-50/40 dark:bg-dark-surface">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Our Values" title="Operating principles behind every order" description="Professional, transparent execution with reliability at each stage." center />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = valueIcons[i] || FiCheckCircle;
              return (
                <AnimatedCard key={v.title} delay={i * 0.1}>
                  <div className="group text-center p-8 rounded-2xl bg-white dark:bg-dark-card border border-brand-100 dark:border-dark-border hover:border-brand-300 dark:hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl h-full">
                    <div className="w-14 h-14 rounded-2xl bg-brand-100 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-5 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-brand-800 dark:text-white mb-2">{v.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{v.description}</p>
                  </div>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── QUOTE FORM ─── */}
      <section className="py-24 bg-white dark:bg-dark-bg">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <SectionHeading eyebrow="Request Quote" title="Share your requirement and get a structured response" description="Send details on quantity, timeline, and target product. We reply with a practical sourcing plan." />
              <AnimatedCard delay={0.2}>
                <div className="mt-10 space-y-5">
                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-brand-50 dark:bg-dark-card border border-brand-100 dark:border-dark-border">
                    <FiCheckCircle className="text-accent text-xl shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-brand-800 dark:text-white">Structured Execution</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Every inquiry gets a clear roadmap with timelines and milestones.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-brand-50 dark:bg-dark-card border border-brand-100 dark:border-dark-border">
                    <FiShield className="text-accent text-xl shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-brand-800 dark:text-white">Quality Guaranteed</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">AQL-based inspections and documented compliance at every stage.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-brand-50 dark:bg-dark-card border border-brand-100 dark:border-dark-border">
                    <FiGlobe className="text-accent text-xl shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-brand-800 dark:text-white">Global Reach</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Export coordination to buyers across continents with full documentation.</p>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            </div>

            <AnimatedCard delay={0.3}>
              <form onSubmit={handleSubmit} className="bg-white dark:bg-dark-surface rounded-3xl shadow-2xl shadow-brand-600/8 dark:shadow-black/30 border border-brand-100 dark:border-dark-border p-8 lg:p-10">
                {submitted ? (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5">
                      <FiCheckCircle className="text-accent text-3xl" />
                    </div>
                    <h3 className="text-2xl font-bold text-brand-800 dark:text-white mb-2">Inquiry Received</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">Our team will respond with next steps shortly.</p>
                    <button type="button" onClick={() => setSubmitted(false)} className="px-6 py-2.5 bg-brand-600 text-white font-semibold rounded-full hover:bg-brand-700 transition-colors">
                      Send Another
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl font-bold text-brand-800 dark:text-white mb-6">Get Started</h3>
                    <div className="space-y-4">
                      <input className={inputClass} placeholder="Full Name *" value={form.fullName} onChange={(e) => updateField("fullName", e.target.value)} required />
                      <input className={inputClass} placeholder="Company Name" value={form.companyName} onChange={(e) => updateField("companyName", e.target.value)} />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input type="email" className={inputClass} placeholder="Email *" value={form.email} onChange={(e) => updateField("email", e.target.value)} required />
                        <input className={inputClass} placeholder="Phone / WhatsApp" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} />
                      </div>
                      <input className={inputClass} placeholder="Order Quantity / MOQ" value={form.quantity} onChange={(e) => updateField("quantity", e.target.value)} />
                      <textarea className={`${inputClass} resize-none`} rows={4} placeholder="Message / Requirement *" value={form.message} onChange={(e) => updateField("message", e.target.value)} required />
                      <button type="submit" className="w-full py-3.5 bg-brand-600 text-white font-semibold rounded-xl hover:bg-brand-700 transition-all duration-200 hover:shadow-lg hover:shadow-brand-600/25 active:scale-[0.98] flex items-center justify-center gap-2">
                        <FiSend size={18} />
                        Submit Inquiry
                      </button>
                    </div>
                  </>
                )}
              </form>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* ─── CONTACT SNIPPET ─── */}
      <section className="py-20 hero-mesh-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-800/40 to-transparent pointer-events-none" />
        <div className="mx-auto max-w-4xl px-5 md:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{contactDetails.heading}</h2>
            <p className="text-brand-200 text-lg mb-8 max-w-xl mx-auto">{contactDetails.description}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <button onClick={() => onNavigate("Contact")} className="px-8 py-3.5 bg-white text-brand-800 font-semibold rounded-full hover:bg-brand-50 transition-all hover:shadow-lg">
                Open Contact Page
              </button>
              <a href={`mailto:${contactDetails.email}`} className="px-8 py-3.5 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all">
                {contactDetails.email}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
