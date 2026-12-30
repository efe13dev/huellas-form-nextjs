"use client";

import * as React from "react";
import { useId } from "react";

import { cn } from "@/lib/utils";

interface ChoiceGroupProps {
  legend: string;
  hideLegend?: boolean;
  options: Record<string, string>;
  name: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  compact?: boolean;
  ref?: React.Ref<HTMLInputElement>;
}

export function ChoiceGroup({
  legend,
  hideLegend,
  options,
  name,
  value,
  onChange,
  error,
  compact,
  ref,
}: ChoiceGroupProps) {
  const errorId = useId();
  const entries = Object.entries(options);

  return (
    <fieldset
      aria-describedby={error ? errorId : undefined}
      aria-invalid={error ? true : undefined}
    >
      <legend className={cn("mb-2 text-sm font-semibold text-foreground", hideLegend && "sr-only")}>
        {legend}
      </legend>
      <div className={cn("flex flex-wrap", compact ? "gap-1.5" : "gap-2")}>
        {entries.map(([optionValue, label], i) => (
          <label key={optionValue} className="relative cursor-pointer">
            <input
              ref={i === 0 ? ref : undefined}
              type="radio"
              name={name}
              value={optionValue}
              checked={value === optionValue}
              onChange={() => onChange(optionValue)}
              className="peer sr-only"
            />
            <span
              className={cn(
                "flex items-center rounded-md border border-input bg-white text-base transition-colors peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2",
                compact ? "h-9 px-2.5 text-sm" : "h-11 px-4",
              )}
            >
              {label}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  );
}
