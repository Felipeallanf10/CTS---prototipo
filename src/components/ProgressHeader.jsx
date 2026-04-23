import React from "react";
import { CheckCircle2 } from "lucide-react";

const STEP_LABELS = ["Inicio", "Escolha", "Conteudo", "Atividade"];

export default function ProgressHeader({ currentStep }) {
  const progress = ((currentStep - 1) / (STEP_LABELS.length - 1)) * 100;

  return (
    <header className="w-full max-w-5xl rounded-2xl bg-white/80 p-5 shadow-md backdrop-blur">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h1 className="text-lg font-semibold text-textMain">NeuroLearn</h1>
        <span className="rounded-full bg-skySoft px-3 py-1 text-sm font-medium text-accentBlue">
          Etapa {currentStep} de {STEP_LABELS.length}
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accentBlue via-accentLilac to-accentGreen transition-all duration-500"
          style={{ width: `${progress}%` }}
          aria-hidden="true"
        />
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-600 sm:grid-cols-4">
        {STEP_LABELS.map((label, index) => {
          const isDone = index + 1 <= currentStep;
          return (
            <li key={label} className="flex items-center gap-2">
              <CheckCircle2
                size={16}
                className={isDone ? "text-accentGreen" : "text-slate-300"}
                aria-hidden="true"
              />
              <span className={isDone ? "font-medium text-textMain" : ""}>{label}</span>
            </li>
          );
        })}
      </ul>
    </header>
  );
}
