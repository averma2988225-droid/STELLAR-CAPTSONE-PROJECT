import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const NAV_ITEMS = [
  { label: "Platform", to: "/launches" },
  { label: "Pricing", to: "/agencies" },
  { label: "Login", to: "/watchlist" },
];

const itemMotion = {
  initial: { opacity: 0, y: -16 },
  animate: { opacity: 1, y: 0 },
};

const LandingNavbar = () => {
  return (
    <motion.header
      className="mx-auto flex w-full max-w-[1408px] items-center justify-between px-4 pt-6 sm:px-8 sm:pt-8"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to="/"
        className="text-[30px] font-semibold tracking-[-0.04em] text-zinc-100 transition-opacity duration-200 hover:opacity-80"
      >
        Stellar
      </Link>

      <nav className="flex items-center gap-2 sm:gap-3">
        {NAV_ITEMS.map((item, index) => (
          <motion.div
            key={item.label}
            {...itemMotion}
            transition={{ duration: 0.45, delay: 0.12 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              to={item.to}
              className="inline-flex h-12 items-center rounded-full border border-white/35 px-5 text-xs font-medium uppercase tracking-[0.14em] text-zinc-100 transition duration-200 hover:border-white/60 hover:bg-white/6 sm:px-7"
            >
              {item.label}
            </Link>
          </motion.div>
        ))}
      </nav>
    </motion.header>
  );
};

export default LandingNavbar;
