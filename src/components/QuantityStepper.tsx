"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY } from "@/components/cart/CartProvider";

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  /** Accessible name of the thing being changed. */
  itemLabel: string;
  disabled?: boolean;
  size?: "sm" | "md";
}

export function QuantityStepper({
  value,
  onChange,
  itemLabel,
  disabled = false,
  size = "md"
}: QuantityStepperProps) {
  const buttonSize = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const inputSize = size === "sm" ? "h-8 w-10 text-sm" : "h-10 w-12 text-base";

  function commit(raw: string) {
    const parsed = Number.parseInt(raw, 10);
    if (Number.isNaN(parsed)) {
      onChange(1);
      return;
    }
    onChange(Math.min(MAX_QUANTITY, Math.max(1, parsed)));
  }

  return (
    <div className="inline-flex items-center rounded-full border border-ink-200 bg-white">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={disabled || value <= 1}
        className={`${buttonSize} inline-flex items-center justify-center rounded-l-full text-ink-700 transition-colors hover:bg-ink-50 disabled:cursor-not-allowed disabled:text-ink-300`}
        aria-label={`Decrease quantity of ${itemLabel}`}
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={1}
        max={MAX_QUANTITY}
        value={value}
        disabled={disabled}
        aria-label={`Quantity of ${itemLabel}`}
        onChange={(event) => commit(event.target.value)}
        className={`${inputSize} border-x border-ink-200 bg-transparent text-center font-medium text-ink-900 focus:outline-none focus:ring-1 focus:ring-ink-900 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none`}
      />
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={disabled || value >= MAX_QUANTITY}
        className={`${buttonSize} inline-flex items-center justify-center rounded-r-full text-ink-700 transition-colors hover:bg-ink-50 disabled:cursor-not-allowed disabled:text-ink-300`}
        aria-label={`Increase quantity of ${itemLabel}`}
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

export default QuantityStepper;
