import React from "react";

interface AdoptedToggleProps {
  adopted: boolean;
  name: string;
  onChange: (adopted: boolean) => void;
}

const AdoptedToggle: React.FC<AdoptedToggleProps> = ({ adopted, name, onChange }) => (
  <button
    type="button"
    role="switch"
    aria-checked={Boolean(adopted)}
    onClick={(e) => {
      e.stopPropagation();
      onChange(!adopted);
    }}
    className="inline-flex min-h-11 flex-col items-end gap-1 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-row sm:items-center sm:gap-2"
  >
    <span
      aria-hidden
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
        adopted ? "bg-emerald-600" : "bg-input"
      }`}
    >
      <span
        className={`inline-block h-5 w-5 rounded-full bg-white transition-transform ${
          adopted ? "translate-x-[22px]" : "translate-x-0.5"
        }`}
      />
    </span>
    <span className="text-sm">
      <span className="sr-only">{name}: </span>
      <span className={adopted ? "text-emerald-800" : "text-muted-foreground"}>
        {adopted ? "Adoptado" : "Disponible"}
      </span>
    </span>
  </button>
);

export default AdoptedToggle;
