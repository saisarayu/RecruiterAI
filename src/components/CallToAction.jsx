import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function CallToAction() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-24 flex justify-center"
      style={{
        background: "radial-gradient(circle at center, #2a2a2a 0%, #000000 85%)",
      }}
    >
      <div className="text-center max-w-2xl">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-white leading-tight"
        >
          Ready to{" "}
          <span className="text-[#9F7AEA]">
            Hire Better, Faster?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-4 text-gray-300 text-base"
        >
          Join 500+ companies hiring smarter with AI
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-8 flex justify-center gap-4"
        >
          <button className="bg-[#3B82F6] text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2">
            Start Free Trial ▼
          </button>

          <button className="border border-gray-600 text-white px-6 py-3 rounded-lg">
            Schedule Demo
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-6 flex justify-center gap-8 text-gray-400 text-sm"
        >
          <div className="flex items-center gap-2">
            <span>•</span> No credit card required
          </div>

          <div className="flex items-center gap-2">
            <span>•</span> Set up in minutes
          </div>
        </motion.div>

      </div>
    </section>
  );
}
