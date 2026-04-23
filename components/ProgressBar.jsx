import { motion } from "framer-motion";

export default function ProgressBar({ value, label }) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm font-medium text-slate-600">
        <span>{label}</span>
        <span>{safeValue}%</span>
      </div>
      <div className="h-3 rounded-full bg-slate-100">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accentBlue via-accentLilac to-accentGreen"
          initial={{ width: 0 }}
          animate={{ width: `${safeValue}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  );
}
