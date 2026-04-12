// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FiCheckCircle, FiTarget, FiEye, FiHeart, FiAward, FiTrendingUp } from "react-icons/fi";
import SectionHeading from "../components/common/SectionHeading";
import AnimatedCard from "../components/common/AnimatedCard";
import { companyIntro, values } from "../data/siteContent";

const pillars = [
  { icon: FiTarget, title: "Structured Execution", desc: "Every order follows a defined workflow from inquiry to shipment with documented checkpoints." },
  { icon: FiEye, title: "Full Transparency", desc: "Order visibility, inspection clarity, and communication remain central throughout execution." },
  { icon: FiHeart, title: "Buyer-First Approach", desc: "Coordination with vetted partners where buyer requirements drive every decision." },
  { icon: FiAward, title: "Compliance Led", desc: "Registered entity with proper documentation and compliance at every shipment stage." },
];

const milestones = [
  { year: "Founded", title: "Company Established", desc: "Crossroads Overseas Pvt. Ltd. registered as a structured apparel export company." },
  { year: "IEC", title: "Export License", desc: "Import Export Code registration enabling direct global trade operations." },
  { year: "Network", title: "Partner Ecosystem", desc: "Built a vetted manufacturing partner network across key Indian textile regions." },
  { year: "Growth", title: "Expanding Reach", desc: "Continuous improvements in process discipline, buyer onboarding, and quality systems." },
];

export default function AboutPage() {
  return (
    <>
      <section className="hero-mesh relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-brand-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-7xl px-5 md:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400 text-sm font-semibold mb-6">About Crossroads</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-800 dark:text-white leading-[1.1]">
              A professionally managed <span className="text-brand-600 dark:text-brand-400">export partner</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
              We operate as an execution-focused sourcing and export office, helping global buyers source apparel from India with clarity and control.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-dark-bg">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <SectionHeading eyebrow="Our Story" title="Built on discipline, driven by precision" description={companyIntro.body[0]} />
            <AnimatedCard delay={0.2}>
              <div className="space-y-5">
                {companyIntro.body.slice(1).map((p, i) => (
                  <p key={i} className="text-gray-600 dark:text-gray-400 leading-relaxed">{p}</p>
                ))}
                <div className="mt-8 p-6 rounded-2xl bg-brand-50 dark:bg-dark-card border border-brand-100 dark:border-dark-border">
                  <p className="text-sm font-semibold text-brand-600 dark:text-brand-400 mb-1">Our Commitment</p>
                  <p className="text-gray-700 dark:text-gray-400 text-sm leading-relaxed">
                    Capabilities are communicated clearly without inflated claims. We build trust through consistent execution and honest representation.
                  </p>
                </div>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-50/40 dark:bg-dark-surface">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="How We Operate" title="Four pillars of our execution model" description="Every engagement follows these foundational principles." center />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p, i) => (
              <AnimatedCard key={p.title} delay={i * 0.1}>
                <div className="group text-center p-8 rounded-2xl bg-white dark:bg-dark-card border border-brand-100 dark:border-dark-border hover:border-brand-300 dark:hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl h-full">
                  <div className="w-14 h-14 rounded-2xl bg-brand-100 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-5 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                    <p.icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-brand-800 dark:text-white mb-2">{p.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-dark-bg">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Journey" title="Key milestones in our growth" center />
          <div className="mt-16 relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-brand-100 dark:bg-dark-border -translate-x-1/2" />
            <div className="space-y-12">
              {milestones.map((m, i) => (
                <AnimatedCard key={m.title} delay={i * 0.12}>
                  <div className="relative md:grid md:grid-cols-2 md:gap-16">
                    <div className="hidden md:flex absolute left-1/2 top-4 -translate-x-1/2 z-10 w-10 h-10 rounded-full bg-brand-600 items-center justify-center shadow-lg shadow-brand-600/30">
                      <FiTrendingUp className="text-white" size={16} />
                    </div>
                    {i % 2 === 0 ? (
                      <>
                        <div className="md:text-right md:pr-16 pb-6">
                          <span className="text-sm font-bold text-brand-600 dark:text-brand-400">{m.year}</span>
                          <h3 className="text-xl font-bold text-brand-800 dark:text-white mt-1">{m.title}</h3>
                          <p className="text-gray-600 dark:text-gray-400 mt-2">{m.desc}</p>
                        </div>
                        <div className="hidden md:block" />
                      </>
                    ) : (
                      <>
                        <div className="hidden md:block" />
                        <div className="md:pl-16 pb-6">
                          <span className="text-sm font-bold text-brand-600 dark:text-brand-400">{m.year}</span>
                          <h3 className="text-xl font-bold text-brand-800 dark:text-white mt-1">{m.title}</h3>
                          <p className="text-gray-600 dark:text-gray-400 mt-2">{m.desc}</p>
                        </div>
                      </>
                    )}
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 hero-mesh-dark relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 md:px-8 relative z-10">
          <SectionHeading eyebrow="Our Values" title="Principles that guide every interaction" center light />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <AnimatedCard key={v.title} delay={i * 0.1}>
                <div className="p-7 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 h-full">
                  <div className="w-10 h-10 rounded-lg bg-brand-400/20 flex items-center justify-center mb-4">
                    <FiCheckCircle className="text-brand-300" size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{v.title}</h3>
                  <p className="text-brand-300 text-sm leading-relaxed">{v.description}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
