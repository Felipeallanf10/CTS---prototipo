"use client";

import { motion } from "framer-motion";

export default function LearningCard({ title, description, badge, selected, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      className={`w-full rounded-2xl border p-5 text-left shadow-sm transition ${
        selected
          ? "border-accentBlue bg-skySoft ring-2 ring-blue-200"
          : "border-slate-200 bg-white hover:border-slate-300"
      }`}
      aria-pressed={selected}
    >
      <span className="mb-3 inline-block rounded-full bg-lilacSoft px-3 py-1 text-xs font-semibold text-accentLilac">
        {badge}
      </span>
      <h3 className="text-xl font-semibold text-textMain">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
    </motion.button>
  );
}
