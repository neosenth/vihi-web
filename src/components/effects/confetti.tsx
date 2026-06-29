"use client";

import { useEffect } from "react";
import { useConfetti } from "@/hooks";

interface ConfettiTriggerProps {
  trigger: boolean;
  type?: "default" | "cannon" | "sides" | "stars";
}

export function ConfettiTrigger({ trigger, type = "cannon" }: ConfettiTriggerProps) {
  const { fireConfetti, fireConfettiCannon, fireConfettiSides, fireConfettiStars } =
    useConfetti();

  useEffect(() => {
    if (!trigger) return;

    switch (type) {
      case "cannon":
        fireConfettiCannon();
        break;
      case "sides":
        fireConfettiSides();
        break;
      case "stars":
        fireConfettiStars();
        break;
      default:
        fireConfetti();
    }
  }, [trigger, type, fireConfetti, fireConfettiCannon, fireConfettiSides, fireConfettiStars]);

  return null;
}