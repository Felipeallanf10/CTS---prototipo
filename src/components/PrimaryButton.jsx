import React from "react";

export default function PrimaryButton({ children, onClick, className = "", ...props }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl bg-accentBlue px-7 py-4 text-base font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-blue-700 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
