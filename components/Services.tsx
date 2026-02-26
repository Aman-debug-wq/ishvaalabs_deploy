"use client";

import {
  Bot,
  Sparkles,
  Brain,
  Cpu,
  Workflow,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    icon: Bot,
    title: "Agentic AI for Work Productivity",
    description:
      "Intelligent automation for workflows. Deploy AI agents that handle tasks, streamline operations, and boost team efficiency.",
  },
  {
    icon: Sparkles,
    title: "GenAI Solutions",
    description:
      "Generative AI applications tailored to your needs. From content creation to creative automation.",
  },
  {
    icon: Brain,
    title: "LLM Development",
    description:
      "Large Language Model solutions built for your use case. Custom models and integrations.",
  },
  {
    icon: Cpu,
    title: "Fine-Tuning LLMs",
    description:
      "Custom model training to align LLMs with your domain, tone, and business requirements.",
  },
  {
    icon: Workflow,
    title: "Agentic AI Solutions",
    description:
      "End-to-end agent development. Design, build, and deploy autonomous AI systems.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="scroll-mt-24 px-6 py-24" ref={ref}>
      <div className="mx-auto max-w-6xl">
        <motion.h2
          className="text-center text-3xl font-bold text-white sm:text-4xl"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Our Services
        </motion.h2>
        <motion.p
          className="mx-auto mt-4 max-w-2xl text-center text-zinc-400"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          From GenAI to fine-tuned LLMs and agentic systems—we deliver AI
          solutions that drive results.
        </motion.p>
        <motion.div
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              transition={{ duration: 0.5, ease: "easeOut" }}
              whileHover={{
                y: -4,
                borderColor: "rgba(34, 211, 238, 0.3)",
                backgroundColor: "rgba(255, 255, 255, 0.04)",
              }}
              className="group rounded-xl border border-white/5 bg-white/[0.02] p-6"
            >
              <div className="mb-4 inline-flex rounded-lg bg-cyan-500/10 p-3 text-cyan-400 transition-colors group-hover:bg-cyan-500/20">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-400">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
