import { useEffect } from "react";
import { mountLiquidGlass } from "../lib/liquidGlass";

/** Turns every lens control into a real refracting element (Skia/Blink only). */
export default function LiquidGlassDriver() {
  useEffect(() => mountLiquidGlass(), []);
  return null;
}
