// app/components/animations/FadeIn.js
"use client";

import { motion } from "framer-motion";

/**
 * A reusable component to animate children fading in and moving up.
 * @param {object} props
 * @param {React.ReactNode} props.children - The content to animate.
 * @param {number} [props.delay] - Optional delay in seconds.
 * @param {string} [props.className] - Optional additional class names.
 */
export default function FadeIn({ children, delay = 0, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} // Only animate once
      transition={{ duration: 0.5, delay: delay }}
    >
      {children}
    </motion.div>
  );
}