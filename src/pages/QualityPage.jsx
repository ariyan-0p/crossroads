// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FiCheckCircle, FiFileText, FiShield, FiArrowRight } from "react-icons/fi";
import SectionHeading from "../components/common/SectionHeading";
import AnimatedCard from "../components/common/AnimatedCard";
import {
  qualityFlow,
  qualityInspectionPoints,
  exportDocumentation,
  registrations,
  partnerCertifications,
} from "../data/siteContent";

export default function QualityPage() {
  return (
    <>
      <section className="hero-mesh relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-40 right-10 w-72 h-72 bg-brand-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-7xl px-5 md:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400 text-sm font-semibold mb-6">Quality & Compliance</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-800 dark:text-white leading-[1.1]">
              Discipline at <span className="text-brand-600 dark:text-brand-400">every stage</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
              Shipment release happens only after approved quality checks and complete documentation. Every order follows a defined flow.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-dark-bg">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Process Flow" title="From spec review to shipment" description="Each stage must pass before the order moves forward." center />
          <div className="mt-16 flex flex-col md:flex-row items-center md:items-start justify-center gap-6 md:gap-0">
            {qualityFlow.map((step, i) => (
              <AnimatedCard key={step} delay={i * 0.12}>
                <div className="flex flex-col md:flex-row items-center">
                  <div className="flex flex-col items-center text-center md:px-6">
                    <div className="w-16 h-16 rounded-2xl bg-brand-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-600/25 mb-4">{i + 1}</div>
                    <p className="text-brand-800 dark:text-white font-semibold text-sm max-w-[120px]">{step}</p>
                  </div>
                  {i < qualityFlow.length - 1 && <div className="hidden md:block w-16 h-0.5 bg-gradient-to-r from-brand-300 to-brand-200 dark:from-brand-500 dark:to-brand-600 mt-[-32px]" />}
                  {i < qualityFlow.length - 1 && <div className="md:hidden w-0.5 h-8 bg-brand-200 dark:bg-dark-border my-2" />}
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-50/40 dark:bg-dark-surface">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <AnimatedCard>
              <div className="bg-white dark:bg-dark-card rounded-2xl border border-brand-100 dark:border-dark-border p-8 lg:p-10 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400 flex items-center justify-center"><FiShield size={20} /></div>
                  <h3 className="text-xl font-bold text-brand-800 dark:text-white">Quality Inspection Points</h3>
                </div>
                <ul className="space-y-4">
                  {qualityInspectionPoints.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <FiCheckCircle className="text-accent shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedCard>
            <AnimatedCard delay={0.15}>
              <div className="bg-white dark:bg-dark-card rounded-2xl border border-brand-100 dark:border-dark-border p-8 lg:p-10 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400 flex items-center justify-center"><FiFileText size={20} /></div>
                  <h3 className="text-xl font-bold text-brand-800 dark:text-white">Export Documentation</h3>
                </div>
                <ul className="space-y-4">
                  {exportDocumentation.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <FiCheckCircle className="text-accent shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-dark-bg">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid md:grid-cols-2 gap-16">
            <AnimatedCard>
              <div>
                <SectionHeading eyebrow="Our Registrations" title="Compliance foundation" description="Crossroads operates with proper regulatory registrations for export activity." />
                <div className="mt-8 flex flex-wrap gap-3">
                  {registrations.map((reg) => (
                    <span key={reg} className="px-5 py-2.5 rounded-xl bg-brand-600 text-white font-semibold text-sm shadow-lg shadow-brand-600/20">{reg}</span>
                  ))}
                </div>
              </div>
            </AnimatedCard>
            <AnimatedCard delay={0.15}>
              <div>
                <SectionHeading eyebrow="Partner Certifications" title="Manufacturing standards" description="Production through partners holding internationally recognized quality and sustainability certifications." />
                <div className="mt-8 flex flex-wrap gap-3">
                  {partnerCertifications.map((cert) => (
                    <span key={cert} className="px-5 py-2.5 rounded-xl bg-brand-50 dark:bg-brand-400/10 border border-brand-200 dark:border-brand-400/20 text-brand-700 dark:text-brand-400 font-semibold text-sm">{cert}</span>
                  ))}
                </div>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </section>

      <section className="py-20 hero-mesh-dark relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-5 md:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Quality is not an option — it's our standard</h2>
            <p className="text-brand-200 text-lg mb-8 max-w-xl mx-auto">Every shipment passes documented quality checkpoints before release.</p>
            <button className="group inline-flex items-center gap-2 px-8 py-3.5 bg-white text-brand-800 font-semibold rounded-full hover:bg-brand-50 transition-all hover:shadow-lg">
              Discuss Quality Requirements
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
