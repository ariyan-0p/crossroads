import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiCheckCircle, FiArrowRight } from "react-icons/fi";
import SectionHeading from "../components/common/SectionHeading";
import AnimatedCard from "../components/common/AnimatedCard";
import { productCategories, partnerCertifications } from "../data/siteContent";

const productDetails = {
  "T-Shirts": {
    features: ["Round neck, V-neck, crew neck options", "100% cotton, blended, organic fabrics", "180–220 GSM weight range", "Custom print, embroidery, and wash finishes", "Buyer-spec sizing and labeling"],
    moq: "500 pieces per style/color",
  },
  "Polo Shirts": {
    features: ["Button-down and mandarin collar options", "Pique cotton and jersey knit fabrics", "Custom placket, collar, and cuff designs", "Woven labels, printed tags, branded packaging", "Export-grade finishing standards"],
    moq: "500 pieces per style/color",
  },
  "Sweatshirts & Hoodies": {
    features: ["Pullover and zip-through options", "Fleece, French Terry, loopback fabrics", "280–400 GSM weight range", "Brushed and unbrushed interiors", "Hood lining, drawcord, and pocket customization"],
    moq: "300 pieces per style/color",
  },
  "Custom Apparel": {
    features: ["Tech-pack driven development", "Fit samples, pre-production samples, size sets", "Private label and branded packaging", "Custom trims, labels, hang tags, polybags", "Full buyer specification compliance"],
    moq: "Varies by complexity",
  },
};

export default function ProductsPage() {
  const [expanded, setExpanded] = useState(null);

  return (
    <>
      <section className="hero-mesh relative pt-32 pb-20 overflow-hidden">
        <div className="absolute bottom-10 left-10 w-56 h-56 bg-accent/8 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-7xl px-5 md:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400 text-sm font-semibold mb-6">Product Range</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-800 dark:text-white leading-[1.1]">
              Export programs across <span className="text-brand-600 dark:text-brand-400">core categories</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
              From cotton basics to fully custom programs — each category managed with buyer specs, process control, and export-focused quality standards.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-dark-bg">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {productCategories.map((cat, i) => {
              const detail = productDetails[cat.title];
              const isOpen = expanded === cat.title;
              return (
                <AnimatedCard key={cat.title} delay={i * 0.1}>
                  <div className="group relative bg-white dark:bg-dark-card rounded-2xl border border-brand-100 dark:border-dark-border hover:border-brand-300 dark:hover:border-brand-500/30 transition-all duration-300 overflow-hidden hover:shadow-xl hover:shadow-brand-600/5 dark:hover:shadow-black/20">
                    <div className="p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center text-white">
                          <span className="text-lg font-bold">{String(i + 1).padStart(2, "0")}</span>
                        </div>
                        {detail?.moq && (
                          <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">{detail.moq}</span>
                        )}
                      </div>
                      <h3 className="text-2xl font-bold text-brand-800 dark:text-white mb-3">{cat.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{cat.description}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {cat.tags.map((tag) => (
                          <span key={tag} className="px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400 text-xs font-medium border border-brand-100 dark:border-brand-400/20">{tag}</span>
                        ))}
                      </div>
                      {detail && (
                        <button onClick={() => setExpanded(isOpen ? null : cat.title)} className="mt-6 flex items-center gap-2 text-brand-600 dark:text-brand-400 font-semibold text-sm hover:gap-3 transition-all">
                          {isOpen ? "Show Less" : "View Specifications"}
                          <FiChevronDown className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                      )}
                    </div>
                    <AnimatePresence>
                      {isOpen && detail && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                          <div className="px-8 pb-8 pt-2 border-t border-brand-50 dark:border-dark-border">
                            <ul className="space-y-3">
                              {detail.features.map((f) => (
                                <li key={f} className="flex items-start gap-3">
                                  <FiCheckCircle className="text-accent shrink-0 mt-0.5" />
                                  <span className="text-gray-700 dark:text-gray-300 text-sm">{f}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-50/40 dark:bg-dark-surface">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Certifications" title="Manufacturing partner standards" description="Production coordinated through partners holding internationally recognized certifications." center />
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {partnerCertifications.map((cert) => (
              <motion.span key={cert} whileHover={{ scale: 1.05 }} className="px-6 py-3 rounded-2xl bg-white dark:bg-dark-card border border-brand-100 dark:border-dark-border text-brand-700 dark:text-brand-400 font-semibold shadow-sm hover:shadow-md hover:border-brand-300 dark:hover:border-brand-500/30 transition-all cursor-default">
                {cert}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 hero-mesh-dark relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-5 md:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Need a custom apparel program?</h2>
            <p className="text-brand-200 text-lg mb-8 max-w-xl mx-auto">Share your tech-pack or product brief. We'll respond with feasibility, timeline, and a structured sourcing plan.</p>
            <button className="group inline-flex items-center gap-2 px-8 py-3.5 bg-white text-brand-800 font-semibold rounded-full hover:bg-brand-50 transition-all hover:shadow-lg">
              Start Your Inquiry
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
