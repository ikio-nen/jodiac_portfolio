import { useEffect } from "react";

/**
 * Custom cursor: a hard dot that tracks the pointer exactly and a soft ring
 * that lags behind it. `data-cursor="Label"` grows the ring and prints the
 * label; `data-cursor="hover"` only grows the ring.
 */
export default function Cursor() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    const label = document.getElementById("cursor-label");
    if (!dot || !ring || !label) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let x = targetX;
    let y = targetY;
    let raf = 0;
    let shown = false;
    let overField = false;

    const setShown = (next: boolean) => {
      if (shown === next) return;
      shown = next;
      dot.style.opacity = next ? "1" : "0";
      ring.style.opacity = next ? "1" : "0";
    };

    const resetRing = () => {
      ring.classList.remove("is-active", "has-label");
      label.textContent = "";
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      setShown(!overField);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      // Text fields and sliders keep their native cursor, and the custom one steps aside.
      overField = Boolean(target?.closest?.("input, select, textarea"));
      if (overField) {
        setShown(false);
        resetRing();
        return;
      }
      const el = target?.closest?.("[data-cursor]") as HTMLElement | null;
      if (!el) {
        resetRing();
        return;
      }
      const text = el.dataset.cursor ?? "";
      const hasLabel = text.length > 0 && text !== "hover";
      ring.classList.add("is-active");
      ring.classList.toggle("has-label", hasLabel);
      label.textContent = hasLabel ? text : "";
    };

    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");
    const onLeave = () => setShown(false);
    const onEnter = () => setShown(true);

    const tick = () => {
      x += (targetX - x) * 0.18;
      y += (targetY - y) * 0.18;
      ring.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
      root.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div id="cursor-dot" className="cursor-dot" aria-hidden="true" />
      <div id="cursor-ring" className="cursor-ring" aria-hidden="true">
        <span id="cursor-label" className="cursor-ring__label" />
      </div>
    </>
  );
}
