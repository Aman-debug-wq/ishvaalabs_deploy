"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="scroll-mt-24 px-6 py-24" ref={ref}>
      <div className="mx-auto max-w-4xl">
        <motion.h2
          className="text-center text-3xl font-bold text-white sm:text-4xl"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          About Ishvaalabs
        </motion.h2>
        <motion.div
          className="mt-12 space-y-6 text-center text-zinc-400"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
        >
          <motion.p
            className="text-lg leading-relaxed"
            variants={fadeUp}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            Ishvaalabs focuses on solving and providing services around AI,
            GenAI, LLMs, fine-tuning, and Agentic AI. We help organizations
            harness the power of intelligent systems to transform productivity
            and innovation.
          </motion.p>
          <motion.p
            className="text-lg leading-relaxed"
            variants={fadeUp}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            Our expertise spans from custom LLM development to deploying
            agentic workflows that automate complex tasks. We combine
            innovation, technical expertise, and a client-focused approach to
            deliver AI solutions that matter.
          </motion.p>
        </motion.div>
        <motion.div
          className="mt-12 flex flex-wrap justify-center gap-6"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
        >
          {["Innovation", "Expertise", "Client-Focused"].map((value) => (
            <motion.span
              key={value}
              variants={fadeUp}
              transition={{ duration: 0.4, ease: "easeOut" }}
              whileHover={{ scale: 1.05 }}
              className="rounded-full border border-cyan-500/20 bg-cyan-500/5 px-4 py-2 text-sm font-medium text-cyan-400"
            >
              {value}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
