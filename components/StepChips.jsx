export default function StepChips({ current }) {
  const steps = ["Onboarding", "Dashboard", "Estilo", "Modulo", "Atividade"];

  return (
    <ul className="grid grid-cols-2 gap-2 text-sm text-slate-700 sm:grid-cols-5">
      {steps.map((step, index) => {
        const active = index <= current;
        return (
          <li
            key={step}
            className={`rounded-xl border px-3 py-2 text-center font-medium ${
              active ? "border-blue-200 bg-skySoft text-accentBlue" : "border-slate-200 bg-white"
            }`}
          >
            {step}
          </li>
        );
      })}
    </ul>
  );
}
