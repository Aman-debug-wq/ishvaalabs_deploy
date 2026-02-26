"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const { scrollY } = useScroll();
  const blur1Y = useTransform(scrollY, [0, 400], [0, 80]);
  const blur2Y = useTransform(scrollY, [0, 400], [0, -60]);
  const blur3Y = useTransform(scrollY, [0, 400], [0, 40]);
  const contentOpacity = useTransform(scrollY, [0, 200], [1, 0.3]);

  return (
    <section className="relative min-h-screen overflow-hidden px-6 pt-32 pb-20">
      {/* Hero-specific parallax orbs - layered over AIBackground */}
      <motion.div
        style={{ y: blur1Y }}
        className="absolute left-1/2 top-1/4 -z-10 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/25 blur-[140px]"
      />
      <motion.div
        style={{ y: blur2Y }}
        className="absolute bottom-1/4 right-1/4 -z-10 h-[350px] w-[350px] rounded-full bg-violet-500/20 blur-[110px]"
      />
      <motion.div
        style={{ y: blur3Y }}
        className="absolute left-1/3 bottom-1/3 -z-10 h-[200px] w-[200px] rounded-full bg-indigo-500/15 blur-[80px]"
      />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="mx-auto max-w-4xl text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl">
          Ishvaalabs
        </h1>
        <motion.p
          className="mt-6 text-xl font-medium text-cyan-400 sm:text-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          Agentic AI for the Future of Work
        </motion.p>
        <motion.p
          className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
        >
          We solve and provide services around AI, GenAI, LLMs, fine-tuning, and
          Agentic AI solutions—transforming how teams work.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
        >
          <Link href="#contact">
            <motion.span
              className="mt-10 inline-block rounded-lg bg-cyan-500 px-8 py-3 font-semibold text-black"
              whileHover={{
                backgroundColor: "#22d3ee",
                boxShadow: "0 0 30px rgba(34, 211, 238, 0.4)",
                scale: 1.02,
              }}
              whileTap={{ scale: 0.98 }}
            >
              Get in Touch
            </motion.span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
