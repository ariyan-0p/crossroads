import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle, FiClock, FiGlobe } from "react-icons/fi";
import SectionHeading from "../components/common/SectionHeading";
import AnimatedCard from "../components/common/AnimatedCard";
import { contactDetails } from "../data/siteContent";

const initial = { name: "", email: "", company: "", phone: "", product: "", quantity: "", message: "" };

const contactCards = [
  { icon: FiMail, label: "Email", value: contactDetails.email, href: `mailto:${contactDetails.email}` },
  { icon: FiPhone, label: "Phone / WhatsApp", value: contactDetails.phone, href: `tel:${contactDetails.phone.replace(/\s/g, "")}` },
  { icon: FiMapPin, label: "Location", value: contactDetails.location },
  { icon: FiClock, label: "Response Time", value: "Within 24 hours" },
];

export default function ContactPage() {
  const [form, setForm] = useState(initial);
  const [sent, setSent] = useState(false);

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setForm(initial);
  };

  const inputClass =
    "w-full px-5 py-3.5 rounded-xl bg-gray-50 dark:bg-dark-card border border-gray-200 dark:border-dark-border text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all";

  return (
    <>
      <section className="hero-mesh relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-32 left-20 w-64 h-64 bg-brand-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-7xl px-5 md:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400 text-sm font-semibold mb-6">Get In Touch</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-800 dark:text-white leading-[1.1]">
              Let's start your <span className="text-brand-600 dark:text-brand-400">sourcing journey</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">{contactDetails.description}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-dark-bg">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactCards.map((c, i) => (
              <AnimatedCard key={c.label} delay={i * 0.08}>
                <div className="group p-6 rounded-2xl border border-brand-100 dark:border-dark-border hover:border-brand-300 dark:hover:border-brand-500/30 bg-white dark:bg-dark-card hover:bg-brand-50/40 dark:hover:bg-dark-border/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg h-full">
                  <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-4 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                    <c.icon size={22} />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-1">{c.label}</p>
                  {c.href ? (
                    <a href={c.href} className="text-brand-800 dark:text-white font-semibold hover:text-brand-600 dark:hover:text-brand-400 transition-colors break-all">{c.value}</a>
                  ) : (
                    <p className="text-brand-800 dark:text-white font-semibold">{c.value}</p>
                  )}
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-50/40 dark:bg-dark-surface">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            <div className="lg:col-span-2">
              <SectionHeading eyebrow="Inquiry Form" title="Share your requirements" description="Provide your product details and our team will respond with a structured execution plan." />
              <AnimatedCard delay={0.2}>
                <div className="mt-10 space-y-5">
                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-dark-card border border-brand-100 dark:border-dark-border">
                    <FiCheckCircle className="text-accent text-xl shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-brand-800 dark:text-white text-sm">Quick Response</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">All inquiries acknowledged within 24 hours.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-dark-card border border-brand-100 dark:border-dark-border">
                    <FiGlobe className="text-accent text-xl shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-brand-800 dark:text-white text-sm">Global Coordination</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">Working with buyers across continents.</p>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            </div>

            <div className="lg:col-span-3">
              <AnimatedCard delay={0.15}>
                <form onSubmit={onSubmit} className="bg-white dark:bg-dark-surface rounded-3xl shadow-2xl shadow-brand-600/8 dark:shadow-black/30 border border-brand-100 dark:border-dark-border p-8 lg:p-10">
                  {sent ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5">
                        <FiCheckCircle className="text-accent text-3xl" />
                      </div>
                      <h3 className="text-2xl font-bold text-brand-800 dark:text-white mb-2">Message Sent!</h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-6">Thank you. We'll get back to you with a structured response.</p>
                      <button type="button" onClick={() => setSent(false)} className="px-6 py-2.5 bg-brand-600 text-white font-semibold rounded-full hover:bg-brand-700 transition-colors">
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <>
                      <h3 className="text-xl font-bold text-brand-800 dark:text-white mb-6">Request a Quote</h3>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <input className={inputClass} placeholder="Full Name *" value={form.name} onChange={(e) => update("name", e.target.value)} required />
                          <input className={inputClass} placeholder="Company Name" value={form.company} onChange={(e) => update("company", e.target.value)} />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <input type="email" className={inputClass} placeholder="Email Address *" value={form.email} onChange={(e) => update("email", e.target.value)} required />
                          <input className={inputClass} placeholder="Phone / WhatsApp" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <input className={inputClass} placeholder="Product Category" value={form.product} onChange={(e) => update("product", e.target.value)} />
                          <input className={inputClass} placeholder="Order Quantity / MOQ" value={form.quantity} onChange={(e) => update("quantity", e.target.value)} />
                        </div>
                        <textarea className={`${inputClass} resize-none`} rows={5} placeholder="Message / Detailed Requirements *" value={form.message} onChange={(e) => update("message", e.target.value)} required />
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
        </div>
      </section>
    </>
  );
}
