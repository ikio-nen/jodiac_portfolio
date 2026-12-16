import { useEffect, type DependencyList, type RefObject } from "react";
import { LiquidGlass, type GlassConfig } from "../vendor/liquidglass/index.js";

/**
 * Dual-engine liquid glass:
 * 1) Primary: @ybouane/liquidglass WebGL refraction shader with dual-pass blur,
 *    chromatic aberration, Fresnel rim, and hardware drop shadow on section roots.
 * 2) Fallback: per-element SVG displacement map (chrome/fixed bars/fallback).
 *
 * Matches the user-tuned playground preset: blurAmount 0.25, refraction 0.69,
 * chromAberration 0.225, edgeHighlight 0.05, specular 0, fresnel 1, zRadius 38,
 * shadowOpacity 0.3, shadowSpread 10.
 */

export const GLASS_WEBGL_DEFAULTS: Partial<GlassConfig> = {
  blurAmount: 0.25,
  refraction: 0.69,
  chromAberration: 0.225,
  edgeHighlight: 0.05,
  specular: 0,
  fresnel: 1,
  distortion: 0,
  cornerRadius: 40,
  zRadius: 38,
  opacity: 1,
  saturation: 0,
  tintStrength: 0,
  brightness: 0,
  shadowOpacity: 0.3,
  shadowSpread: 10,
  shadowOffsetY: 1,
  floating: false,
  button: false,
  bevelMode: 0,
};

let webglSupported: boolean | null = null;

function supportsWebGL(): boolean {
  if (webglSupported !== null) return webglSupported;
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    webglSupported = !!(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
    );
  } catch {
    webglSupported = false;
  }
  return webglSupported;
}

function supportsFilterBackdrop(): boolean {
  if (typeof CSS === "undefined" || typeof CSS.supports !== "function") return false;
  return (
    CSS.supports("backdrop-filter", "url(#liquid)") ||
    CSS.supports("-webkit-backdrop-filter", "url(#liquid)")
  );
}

/* ---------- User preference & reduced-transparency gate ---------- */

const STORAGE_KEY = "jodiac_liquid_glass";
const listeners = new Set<() => void>();

function readInitialPreference(): boolean {
  try {
    const param = new URLSearchParams(window.location.search).get("glass");
    if (param === "off") return false;
    if (param === "on") return true;
    return window.localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

let enabled = readInitialPreference();
let stopSvgDriver: (() => void) | null = null;

export function isLiquidGlassSupported(): boolean {
  return supportsWebGL() || (supportsFilterBackdrop() && typeof ResizeObserver !== "undefined");
}

export function isLiquidGlassEnabled(): boolean {
  return enabled && isLiquidGlassSupported();
}

export function subscribeLiquidGlass(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function wantsSolidSurfaces(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(
    "(prefers-reduced-transparency: reduce), (prefers-contrast: more)"
  ).matches;
}

function shouldRunGlass(): boolean {
  return enabled && !wantsSolidSurfaces();
}

function syncRootFlags() {
  const active = shouldRunGlass();
  const useWebGL = active && supportsWebGL();
  document.documentElement.classList.toggle("glass-simple", !active);
  document.documentElement.classList.toggle("glass-webgl", useWebGL);
}

/**
 * Mounts @ybouane/liquidglass WebGL shaders on a section root container.
 * Glass elements must be direct children of `rootRef.current`.
 */
export function useLiquidGlassRoot(
  rootRef: RefObject<HTMLElement | null>,
  selector = "[data-lg]",
  deps: DependencyList = []
) {
  useEffect(() => {
    let cancelled = false;
    let instance: LiquidGlass | null = null;
    let mountedEls: HTMLElement[] = [];

    const teardown = () => {
      if (instance) {
        instance.destroy();
        instance = null;
      }
      mountedEls.forEach((el) => el.classList.remove("is-webgl-glass"));
      mountedEls = [];
    };

    const boot = async () => {
      teardown();
      syncRootFlags();

      const root = rootRef.current;
      if (!root || !shouldRunGlass() || !supportsWebGL()) return;

      const els = Array.from(root.children).filter(
        (child): child is HTMLElement => child instanceof HTMLElement && child.matches(selector)
      );
      if (els.length === 0) return;

      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Ignore font readiness rejections and continue with fallback fonts.
      }
      if (cancelled) return;

      try {
        const lg = await LiquidGlass.init({
          root,
          glassElements: els,
          defaults: GLASS_WEBGL_DEFAULTS,
        });
        if (cancelled) {
          lg.destroy();
          return;
        }
        instance = lg;
        mountedEls = els;
        els.forEach((el) => el.classList.add("is-webgl-glass"));
      } catch {
        // Fall back to CSS frosted glass silently if WebGL init fails.
      }
    };

    const onImageLoad = (event: Event) => {
      if (!instance) return;
      if (event.target instanceof HTMLElement) {
        instance.markChanged(event.target);
      }
    };

    const root = rootRef.current;
    root?.addEventListener("load", onImageLoad, true);
    void boot();

    const unsub = subscribeLiquidGlass(() => {
      void boot();
    });

    return () => {
      cancelled = true;
      root?.removeEventListener("load", onImageLoad, true);
      unsub();
      teardown();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rootRef, selector, ...deps]);
}

/* ---------- Fallback per-element SVG refraction for fixed controls & modals ---------- */

type LiquidTarget = {
  filter: SVGFilterElement;
  sizer: ResizeObserver;
  apply: () => void;
  cleanup: () => void;
};

const SVG_SELECTOR = [
  ".nav__burger",
  ".modal__close",
  ".service__icon",
  ".cs_arrow",
  ".scs_pill",
  ".scs_arrow",
  ".btn:not([data-lg])",
  ".book__round:not([data-lg])",
  ".footer__subscribe-form input",
].join(",");

function roundedRectSdf(
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
): number {
  const hx = width / 2 - radius;
  const hy = height / 2 - radius;
  const qx = Math.abs(x - width / 2) - hx;
  const qy = Math.abs(y - height / 2) - hy;
  const ax = Math.max(qx, 0);
  const ay = Math.max(qy, 0);
  return Math.hypot(ax, ay) + Math.min(Math.max(qx, qy), 0) - radius;
}

export function createDisplacementMap(
  width: number,
  height: number,
  radius: number,
  depth: number
): string {
  const scale = 2;
  const w = Math.max(4, Math.round(width * scale));
  const h = Math.max(4, Math.round(height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const image = ctx.createImageData(w, h);
  const data = image.data;
  const r = Math.min(radius, width / 2, height / 2);
  const eps = 0.75;

  for (let py = 0; py < h; py++) {
    for (let px = 0; px < w; px++) {
      const x = (px + 0.5) / scale;
      const y = (py + 0.5) / scale;
      const index = (py * w + px) * 4;
      const distance = -roundedRectSdf(x, y, width, height, r);

      let dx = 0;
      let dy = 0;

      if (distance > 0 && distance < depth) {
        const t = distance / depth;
        const magnitude = Math.pow(1 - t, 2.2);

        const gx =
          roundedRectSdf(x + eps, y, width, height, r) -
          roundedRectSdf(x - eps, y, width, height, r);
        const gy =
          roundedRectSdf(x, y + eps, width, height, r) -
          roundedRectSdf(x, y - eps, width, height, r);
        const length = Math.hypot(gx, gy) || 1;

        dx = (-gx / length) * magnitude;
        dy = (-gy / length) * magnitude;
      }

      data[index] = 128 + dx * 127;
      data[index + 1] = 128 + dy * 127;
      data[index + 2] = 128;
      data[index + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);
  try {
    return canvas.toDataURL("image/png");
  } catch {
    return "";
  }
}

const SVG_GLASS = {
  blur: 2.5,
  refraction: 0.69,
  chromAberration: 0.225,
  saturation: 1.06,
  brightness: 1.0,
};

const channelMatrix = (red: boolean) =>
  red
    ? "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
    : "0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0";

function enhanceSvg(el: HTMLElement, defs: SVGDefsElement, index: number): LiquidTarget | null {
  const width = el.offsetWidth;
  const height = el.offsetHeight;
  if (!width || !height) return null;

  const style = getComputedStyle(el);
  const radius = parseFloat(style.borderTopLeftRadius) || 0;
  const depth = Math.min(Math.max(height * 0.42, 10), 26);
  const strength = Math.min(Math.max(height * 0.22, 4), 10) * SVG_GLASS.refraction;
  const split = 1 - SVG_GLASS.chromAberration;

  const NS = "http://www.w3.org/2000/svg";
  const id = `lg-${index}-${Math.random().toString(36).slice(2, 7)}`;

  const filter = document.createElementNS(NS, "filter") as SVGFilterElement;
  filter.setAttribute("id", id);
  filter.setAttribute("filterUnits", "userSpaceOnUse");
  filter.setAttribute("x", "0");
  filter.setAttribute("y", "0");
  filter.setAttribute("width", String(width));
  filter.setAttribute("height", String(height));
  filter.setAttribute("color-interpolation-filters", "sRGB");

  const image = document.createElementNS(NS, "feImage") as SVGFEImageElement;
  image.setAttribute("x", "0");
  image.setAttribute("y", "0");
  image.setAttribute("width", String(width));
  image.setAttribute("height", String(height));
  image.setAttribute("preserveAspectRatio", "none");
  image.setAttribute("result", "map");

  const displace = document.createElementNS(NS, "feDisplacementMap") as SVGFEDisplacementMapElement;
  displace.setAttribute("in", "SourceGraphic");
  displace.setAttribute("in2", "map");
  displace.setAttribute("scale", strength.toFixed(2));
  displace.setAttribute("xChannelSelector", "R");
  displace.setAttribute("yChannelSelector", "G");
  displace.setAttribute("result", "redPass");

  filter.appendChild(image);

  const bluePass = document.createElementNS(NS, "feDisplacementMap") as SVGFEDisplacementMapElement;
  bluePass.setAttribute("in", "SourceGraphic");
  bluePass.setAttribute("in2", "map");
  bluePass.setAttribute("scale", (strength * split).toFixed(2));
  bluePass.setAttribute("xChannelSelector", "R");
  bluePass.setAttribute("yChannelSelector", "G");
  bluePass.setAttribute("result", "bluePass");

  const redOnly = document.createElementNS(NS, "feColorMatrix") as SVGFEColorMatrixElement;
  redOnly.setAttribute("in", "redPass");
  redOnly.setAttribute("type", "matrix");
  redOnly.setAttribute("values", channelMatrix(true));
  redOnly.setAttribute("result", "redChannel");

  const blueOnly = document.createElementNS(NS, "feColorMatrix") as SVGFEColorMatrixElement;
  blueOnly.setAttribute("in", "bluePass");
  blueOnly.setAttribute("type", "matrix");
  blueOnly.setAttribute("values", channelMatrix(false));
  blueOnly.setAttribute("result", "blueChannel");

  const merge = document.createElementNS(NS, "feComposite") as SVGFECompositeElement;
  merge.setAttribute("in", "redChannel");
  merge.setAttribute("in2", "blueChannel");
  merge.setAttribute("operator", "arithmetic");
  merge.setAttribute("k1", "0");
  merge.setAttribute("k2", "1");
  merge.setAttribute("k3", "1");

  filter.appendChild(displace);
  filter.appendChild(bluePass);
  filter.appendChild(redOnly);
  filter.appendChild(blueOnly);
  filter.appendChild(merge);
  defs.appendChild(filter);

  const apply = () => {
    const map = createDisplacementMap(width, height, radius, depth);
    if (!map) return;
    image.setAttributeNS("http://www.w3.org/1999/xlink", "href", map);
    image.setAttribute("href", map);
    const value = `blur(${SVG_GLASS.blur}px) saturate(${SVG_GLASS.saturation * 100}%) brightness(${SVG_GLASS.brightness}) url(#${id})`;
    el.style.backdropFilter = value;
    el.style.setProperty("-webkit-backdrop-filter", value);
    el.classList.add("is-liquid");
  };

  apply();

  const sizer = new ResizeObserver(() => {
    const nextWidth = el.offsetWidth;
    const nextHeight = el.offsetHeight;
    if (!nextWidth || !nextHeight) return;
    if (Math.abs(nextWidth - width) < 1 && Math.abs(nextHeight - height) < 1) return;
    cleanup();
    const next = enhanceSvg(el, defs, index);
    if (next) svgTargets.set(el, next);
  });
  sizer.observe(el);

  const cleanup = () => {
    sizer.disconnect();
    filter.remove();
    el.style.backdropFilter = "";
    el.style.setProperty("-webkit-backdrop-filter", "");
    el.classList.remove("is-liquid");
  };

  return { filter, sizer, apply, cleanup };
}

const svgTargets = new Map<HTMLElement, LiquidTarget>();

function startSvgDriver(): () => void {
  const NS = "http://www.w3.org/2000/svg";
  const host = document.createElementNS(NS, "svg") as SVGSVGElement;
  host.setAttribute("width", "0");
  host.setAttribute("height", "0");
  host.setAttribute("aria-hidden", "true");
  host.style.cssText = "position:fixed;inset:0 auto auto 0;pointer-events:none;opacity:0;";
  const defs = document.createElementNS(NS, "defs") as SVGDefsElement;
  host.appendChild(defs);
  document.body.appendChild(host);

  let nextId = 0;

  const scan = () => {
    for (const [el, target] of svgTargets) {
      if (!document.body.contains(el)) {
        target.cleanup();
        svgTargets.delete(el);
      }
    }
    document.querySelectorAll<HTMLElement>(SVG_SELECTOR).forEach((el) => {
      if (el.closest("[data-lg]") || el.classList.contains("is-webgl-glass") || svgTargets.has(el)) return;
      const target = enhanceSvg(el, defs, ++nextId);
      if (target) svgTargets.set(el, target);
    });
  };

  let scanTimer = 0;
  const queueScan = () => {
    if (scanTimer) return;
    scanTimer = window.setTimeout(() => {
      scanTimer = 0;
      scan();
    }, 60);
  };

  const domObserver = new MutationObserver(queueScan);
  domObserver.observe(document.body, { childList: true, subtree: true });

  scan();
  if (document.fonts?.ready) {
    document.fonts.ready.then(scan);
  }

  return () => {
    if (scanTimer) window.clearTimeout(scanTimer);
    domObserver.disconnect();
    for (const target of svgTargets.values()) target.cleanup();
    svgTargets.clear();
    host.remove();
  };
}

function syncAllDrivers() {
  syncRootFlags();
  const shouldRunSvg = shouldRunGlass() && supportsFilterBackdrop() && typeof ResizeObserver !== "undefined";
  if (shouldRunSvg && !stopSvgDriver) {
    stopSvgDriver = startSvgDriver();
  } else if (!shouldRunSvg && stopSvgDriver) {
    stopSvgDriver();
    stopSvgDriver = null;
  }
}

export function setLiquidGlassEnabled(next: boolean) {
  enabled = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
  } catch {
    // Storage disabled — keep state in memory.
  }
  syncAllDrivers();
  listeners.forEach((listener) => listener());
}

export function mountLiquidGlass(): () => void {
  syncAllDrivers();

  const media = window.matchMedia
    ? window.matchMedia("(prefers-reduced-transparency: reduce), (prefers-contrast: more)")
    : null;
  const onMediaChange = () => {
    syncAllDrivers();
    listeners.forEach((listener) => listener());
  };

  media?.addEventListener("change", onMediaChange);

  return () => {
    media?.removeEventListener("change", onMediaChange);
    if (stopSvgDriver) {
      stopSvgDriver();
      stopSvgDriver = null;
    }
  };
}
