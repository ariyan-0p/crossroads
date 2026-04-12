import { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { FiSun, FiMoon } from "react-icons/fi";
import primaryLogo from "../../assets/logo.png";

export default function Navbar({ pages, activePage, onNavigate, dark, setDark }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (page) => {
    onNavigate(page);
    setOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 dark:bg-dark-bg/80 backdrop-blur-xl shadow-lg shadow-brand-600/5 dark:shadow-black/20 border-b border-brand-100 dark:border-dark-border"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between h-28">
          {/* Logo */}
          <button onClick={() => go("Home")} className="flex items-center gap-3 group" aria-label="Home">
            <img
              src={primaryLogo}
              alt="Crossroads Overseas"
              className="h-20 md:h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105 dark:brightness-0 dark:invert dark:opacity-90"
            />
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {pages.map((page) => (
              <button
                key={page}
                onClick={() => go(page)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  activePage === page
                    ? "text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-400/10"
                    : "text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50/60 dark:hover:bg-brand-400/5"
                }`}
              >
                {page}
                {activePage === page && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-brand-600 dark:bg-brand-400 rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop CTA + Dark toggle */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setDark(!dark)}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-dark-border transition-colors"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
            <button
              onClick={() => go("Contact")}
              className="relative px-6 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-full hover:bg-brand-700 transition-all duration-200 hover:shadow-lg hover:shadow-brand-600/25 active:scale-95"
            >
              Request Quote
            </button>
          </div>

          {/* Mobile: dark toggle + hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setDark(!dark)}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-dark-border transition-colors"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-400/20 transition-colors"
              aria-label="Menu"
              aria-expanded={open}
            >
              {open ? <IoClose size={22} /> : <HiOutlineMenuAlt3 size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-brand-900/30 dark:bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-80 max-w-[85vw] bg-white dark:bg-dark-surface shadow-2xl lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-dark-border">
                <img src={primaryLogo} alt="Crossroads" className="h-9 w-auto dark:brightness-0 dark:invert dark:opacity-90" />
                <button
                  onClick={() => setOpen(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-dark-border transition-colors"
                  aria-label="Close menu"
                >
                  <IoClose size={20} />
                </button>
              </div>
              <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto" aria-label="Mobile">
                {pages.map((page, i) => (
                  <motion.button
                    key={page}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => go(page)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      activePage === page
                        ? "bg-brand-50 dark:bg-brand-400/10 text-brand-600 dark:text-brand-400"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-card"
                    }`}
                  >
                    {page}
                  </motion.button>
                ))}
              </nav>
              <div className="p-5 border-t border-gray-100 dark:border-dark-border">
                <button
                  onClick={() => go("Contact")}
                  className="w-full py-3 bg-brand-600 text-white font-semibold rounded-full hover:bg-brand-700 transition-colors"
                >
                  Request Quote
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
