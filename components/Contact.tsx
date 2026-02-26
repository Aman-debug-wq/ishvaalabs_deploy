"use client";

import { Mail } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="scroll-mt-24 px-6 py-24" ref={ref}>
      <div className="mx-auto max-w-2xl text-center">
        <motion.h2
          className="text-3xl font-bold text-white sm:text-4xl"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Get in Touch
        </motion.h2>
        <motion.p
          className="mt-4 text-zinc-400"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          Ready to transform your workflows with AI? Reach out and let&apos;s
          discuss your project.
        </motion.p>
        <motion.a
          href="mailto:ishvalabs@gmail.com"
          className="mt-8 inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] px-6 py-4 font-medium text-white"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          whileHover={{
            borderColor: "rgba(34, 211, 238, 0.3)",
            backgroundColor: "rgba(34, 211, 238, 0.1)",
          }}
          whileTap={{ scale: 0.98 }}
        >
          <Mail className="h-5 w-5 text-cyan-400" />
          ishvalabs@gmail.com
        </motion.a>
      </div>
    </section>
  );
}
