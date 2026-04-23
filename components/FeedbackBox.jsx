import { CheckCircle2, HeartHandshake, TriangleAlert } from "lucide-react";

export default function FeedbackBox({ type, message }) {
  if (!message) {
    return null;
  }

  const config = {
    success: {
      icon: CheckCircle2,
      classes: "bg-emerald-100 text-emerald-800 border-emerald-200"
    },
    error: {
      icon: TriangleAlert,
      classes: "bg-rose-100 text-rose-800 border-rose-200"
    },
    info: {
      icon: HeartHandshake,
      classes: "bg-skySoft text-accentBlue border-blue-200"
    }
  };

  const selected = config[type] || config.info;
  const Icon = selected.icon;

  return (
    <div className={`rounded-2xl border p-4 text-sm font-semibold ${selected.classes}`} role="status" aria-live="polite">
      <div className="flex items-start gap-2">
        <Icon size={18} aria-hidden="true" className="mt-0.5" />
        <p>{message}</p>
      </div>
    </div>
  );
}
