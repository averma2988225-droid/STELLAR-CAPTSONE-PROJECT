import { motion } from "framer-motion";

const easing = [0.22, 1, 0.36, 1] as const;

const LandingHero = () => {
  return (
    <section className="mx-auto flex w-full max-w-[1408px] px-4 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-24">
      <div className="max-w-[860px]">
        <motion.p
          className="mb-6 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-300"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease: easing }}
        >
          Neural Architecture --
        </motion.p>

        <motion.h1
          className="font-display text-[68px] font-semibold uppercase leading-[0.9] tracking-[-0.03em] text-zinc-100 sm:text-[86px] md:text-[110px] lg:text-[148px]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: easing }}
        >
          Stellar
          <br />
          Core
        </motion.h1>

        <motion.p
          className="mt-6 max-w-[720px] text-lg leading-relaxed text-zinc-400 sm:text-[31px] sm:leading-[1.15]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.42, ease: easing }}
        >
          Deterministic launch intelligence for orbital operations.
          <br className="hidden sm:block" />
          Convert raw telemetry streams into mission-critical decisions.
        </motion.p>

        <motion.button
          type="button"
          className="mt-10 inline-flex h-12 items-center rounded-full border border-white/35 px-6 text-sm font-medium uppercase tracking-[0.14em] text-zinc-100 transition duration-200 hover:border-white/70 hover:bg-white/8 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5, ease: easing }}
          whileHover={{ y: -1, scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          Deploy Instance
        </motion.button>
      </div>
    </section>
  );
};

export default LandingHero;
