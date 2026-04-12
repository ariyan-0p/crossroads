// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, description, center = false, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={center ? "text-center" : ""}
    >
      {eyebrow && (
        <p className={`text-sm font-semibold tracking-widest uppercase mb-3 ${light ? "text-brand-300" : "text-brand-600 dark:text-brand-400"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight ${light ? "text-white" : "text-brand-800 dark:text-white"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-lg leading-relaxed max-w-2xl ${center ? "mx-auto" : ""} ${light ? "text-brand-200" : "text-gray-600 dark:text-gray-400"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
