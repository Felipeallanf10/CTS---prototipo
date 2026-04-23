"use client";

import { motion } from "framer-motion";

export default function Button({ children, variant = "primary", className = "", ...props }) {
  const variants = {
    primary: "bg-accentBlue text-white hover:bg-blue-700 shadow-md",
    secondary: "bg-white text-textMain border border-slate-300 hover:bg-slate-50 shadow-sm",
    ghost: "bg-transparent text-accentBlue hover:bg-skySoft"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      type="button"
      className={`rounded-2xl px-6 py-4 text-base font-semibold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
