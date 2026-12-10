import { useCallback, useEffect, useRef, type PointerEvent } from "react";

type GlassOptions = {
  tilt?: boolean;
  maxTilt?: number;
  lift?: number;
  hoverScale?: number;
};

/**
 * Damped-spring physics + dynamic specular reflection (`--gx`, `--gy`) for frosted glass panels.
 * Runs a `requestAnimationFrame` loop only while active or settling back to rest.
 */
export function useGlassPhysics<T extends HTMLElement>(options: GlassOptions = {}) {
  const { tilt = true, maxTilt = 5.5, lift = -6, hoverScale = 1.015 } = options;
  const ref = useRef<T>(null);
  const rafRef = useRef(0);
  const canTiltRef = useRef(false);

  const stateRef = useRef({
    rx: 0,
    ry: 0,
    ty: 0,
    sc: 1,
    gx: 50,
    gy: 18,
    vrx: 0,
    vry: 0,
    vty: 0,
    vsc: 0,
    vgx: 0,
    vgy: 0,
    trx: 0,
    try_: 0,
    tty: 0,
    tsc: 1,
    tgx: 50,
    tgy: 18,
    hovered: false,
  });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    canTiltRef.current = fine && !reduced;

    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const step = useCallback(() => {
    const el = ref.current;
    if (!el) {
      rafRef.current = 0;
      return;
    }

    const s = stateRef.current;
    const k = 0.14; // spring stiffness
    const d = 0.24; // damping

    const advance = (cur: number, vel: number, tgt: number): [number, number] => {
      const nextVel = (vel + (tgt - cur) * k) * (1 - d);
      return [cur + nextVel, nextVel];
    };

    [s.rx, s.vrx] = advance(s.rx, s.vrx, s.trx);
    [s.ry, s.vry] = advance(s.ry, s.vry, s.try_);
    [s.ty, s.vty] = advance(s.ty, s.vty, s.tty);
    [s.sc, s.vsc] = advance(s.sc, s.vsc, s.tsc);
    [s.gx, s.vgx] = advance(s.gx, s.vgx, s.tgx);
    [s.gy, s.vgy] = advance(s.gy, s.vgy, s.tgy);

    el.style.setProperty("--gx", `${s.gx.toFixed(2)}%`);
    el.style.setProperty("--gy", `${s.gy.toFixed(2)}%`);

    if (tilt && canTiltRef.current) {
      el.style.transform = `perspective(1100px) rotateX(${s.rx.toFixed(3)}deg) rotateY(${s.ry.toFixed(3)}deg) translate3d(0, ${s.ty.toFixed(2)}px, 0) scale3d(${s.sc.toFixed(4)}, ${s.sc.toFixed(4)}, 1)`;
    }

    const settled =
      !s.hovered &&
      Math.abs(s.rx - s.trx) < 0.01 &&
      Math.abs(s.ry - s.try_) < 0.01 &&
      Math.abs(s.ty - s.tty) < 0.02 &&
      Math.abs(s.sc - s.tsc) < 0.0005 &&
      Math.abs(s.vrx) < 0.01 &&
      Math.abs(s.vry) < 0.01 &&
      Math.abs(s.vty) < 0.02 &&
      Math.abs(s.vsc) < 0.0005 &&
      Math.abs(s.gx - s.tgx) < 0.1 &&
      Math.abs(s.gy - s.tgy) < 0.1;

    if (settled) {
      if (tilt && canTiltRef.current) el.style.transform = "";
      rafRef.current = 0;
      return;
    }

    rafRef.current = window.requestAnimationFrame(step);
  }, [tilt]);

  const wake = useCallback(() => {
    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(step);
    }
  }, [step]);

  const onPointerMove = useCallback(
    (event: PointerEvent<T>) => {
      const el = ref.current;
      if (!el || !canTiltRef.current) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

      const s = stateRef.current;
      s.hovered = true;
      s.tgx = px * 100;
      s.tgy = py * 100;

      if (tilt) {
        s.try_ = (px - 0.5) * 2 * maxTilt;
        s.trx = -(py - 0.5) * 2 * maxTilt;
        s.tty = lift;
        s.tsc = hoverScale;
      }
      wake();
    },
    [hoverScale, lift, maxTilt, tilt, wake]
  );

  const onPointerDown = useCallback(() => {
    if (!tilt || !canTiltRef.current) return;
    const s = stateRef.current;
    s.tty = 0;
    s.tsc = 0.985;
    wake();
  }, [tilt, wake]);

  const onPointerUp = useCallback(() => {
    if (!tilt || !canTiltRef.current) return;
    const s = stateRef.current;
    if (s.hovered) {
      s.tty = lift;
      s.tsc = hoverScale;
      wake();
    }
  }, [hoverScale, lift, tilt, wake]);

  const onPointerLeave = useCallback(() => {
    const s = stateRef.current;
    s.hovered = false;
    s.trx = 0;
    s.try_ = 0;
    s.tty = 0;
    s.tsc = 1;
    s.tgx = 50;
    s.tgy = 18;
    wake();
  }, [wake]);

  return {
    ref,
    handlers: {
      onPointerMove,
      onPointerDown,
      onPointerUp,
      onPointerLeave,
    },
  };
}
