import React from "react";

export default function OptionCard({ icon: Icon, title, description, onClick, selected }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-2xl border bg-white p-6 text-left shadow-md transition duration-200 hover:scale-[1.01] hover:shadow-glow ${
        selected ? "border-accentBlue ring-2 ring-blue-200" : "border-slate-200"
      }`}
      aria-pressed={selected}
    >
      <div className="mb-4 inline-flex rounded-2xl bg-skySoft p-3 text-accentBlue">
        <Icon size={28} aria-hidden="true" />
      </div>
      <h3 className="text-xl font-semibold text-textMain">{title}</h3>
      <p className="mt-2 text-slate-600">{description}</p>
    </button>
  );
}
