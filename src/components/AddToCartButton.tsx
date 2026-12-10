"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";

interface AddToCartButtonProps {
  slug: string;
  quantity?: number;
  label?: string;
  className?: string;
  variant?: "primary" | "secondary";
  icon?: "plus" | "bag";
}

export function AddToCartButton({
  slug,
  quantity = 1,
  label = "Add to basket",
  className = "",
  variant = "primary",
  icon = "bag"
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  function handleClick() {
    addItem(slug, quantity);
    setAdded(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1800);
  }

  const base = variant === "primary" ? "btn-primary" : "btn-secondary";

  return (
    <button type="button" onClick={handleClick} className={`${base} ${className}`}>
      {added ? (
        <Check className="h-4 w-4" aria-hidden="true" />
      ) : icon === "plus" ? (
        <Plus className="h-4 w-4" aria-hidden="true" />
      ) : (
        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
      )}
      <span aria-live="polite">{added ? "Added to basket" : label}</span>
    </button>
  );
}

export default AddToCartButton;
