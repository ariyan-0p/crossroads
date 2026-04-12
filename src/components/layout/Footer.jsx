import { FiMail, FiPhone, FiMapPin, FiArrowUpRight } from "react-icons/fi";
import primaryLogo from "../../assets/logo.png";
import secondaryLogo from "../../assets/cover (1) (1).png";
import { contactDetails } from "../../data/siteContent";

const links = ["Home", "About", "Products", "Quality", "Contact"];
const services = ["T-Shirts", "Polo Shirts", "Sweatshirts & Hoodies", "Custom Apparel"];
const certifications = ["MSME", "IEC", "GST", "MCA", "AD Bank"];

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-800 dark:bg-dark-bg text-white relative overflow-hidden border-t border-transparent dark:border-dark-border">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-5 md:px-8 pt-20 pb-10 relative">
        {/* Top section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-14 border-b border-white/10 dark:border-dark-border">
          <div className="flex items-center gap-5">
            <img src={primaryLogo} alt="Crossroads Overseas" className="h-14 w-auto brightness-0 invert opacity-90" />
            <img src={secondaryLogo} alt="Crossroads" className="h-14 w-auto brightness-0 invert opacity-90" />
          </div>
          <button
            onClick={() => onNavigate("Contact")}
            className="group flex items-center gap-2 px-7 py-3 bg-white text-brand-800 font-semibold rounded-full hover:bg-brand-50 transition-all duration-200 hover:shadow-lg hover:shadow-white/10"
          >
            Start a Project
            <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14">
          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-4">Crossroads Overseas</h3>
            <p className="text-brand-300 dark:text-gray-400 text-sm leading-relaxed">
              Structured apparel sourcing and export coordination from India for global buyers.
              Professionally managed with transparency at every stage.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-400 dark:text-gray-500 mb-5">Navigation</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => onNavigate(link)}
                    className="text-brand-200 dark:text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-400 dark:text-gray-500 mb-5">Products</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s} className="text-brand-200 dark:text-gray-400 text-sm">{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-400 dark:text-gray-500 mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMail className="text-brand-400 dark:text-gray-500 mt-0.5 shrink-0" />
                <a href={`mailto:${contactDetails.email}`} className="text-brand-200 dark:text-gray-400 hover:text-white transition-colors text-sm break-all">
                  {contactDetails.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FiPhone className="text-brand-400 dark:text-gray-500 mt-0.5 shrink-0" />
                <span className="text-brand-200 dark:text-gray-400 text-sm">{contactDetails.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <FiMapPin className="text-brand-400 dark:text-gray-500 mt-0.5 shrink-0" />
                <span className="text-brand-200 dark:text-gray-400 text-sm">{contactDetails.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Certifications */}
        <div className="py-6 border-t border-white/10 dark:border-dark-border">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-400 dark:text-gray-500 mr-2">Registrations:</span>
            {certifications.map((cert) => (
              <span
                key={cert}
                className="px-3 py-1 rounded-full bg-white/5 border border-white/10 dark:border-dark-border text-brand-300 dark:text-gray-400 text-xs font-medium"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 dark:border-dark-border">
          <p className="text-brand-400 dark:text-gray-500 text-sm">
            &copy; {year} Crossroads Overseas Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-brand-500 dark:text-gray-600 text-xs">
            Precision in every thread, transparency in every shipment.
          </p>
        </div>
      </div>
    </footer>
  );
}
