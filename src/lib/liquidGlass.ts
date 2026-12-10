/**
 * Liquid glass refraction for controls.
 *
 * Based on the method in "Liquid Glass in the Browser" (kube.io): the glass edge
 * is a convex bezel. Light that passes near the edge bends inward, and the bend
 * fades to zero at the bezel depth. That bend is stored as an image: the red
 * channel holds the X offset, the green channel the Y offset, and 128 means
 * "no shift". `feDisplacementMap` then samples the backdrop through that image.
 *
 * The map is generated per element, at the element's size, so the curvature
 * stays correct for every width and height. It costs one small canvas per
 * element and only runs when the element is laid out.
 */

type LiquidTarget = {
  filter: SVGFilterElement;
  sizer: ResizeObserver;
  apply: () => void;
  cleanup: () => void;
};

const SELECTOR = [
  ".btn",
  ".work-more__pill",
  ".book__round",
  ".nav__burger",
  ".modal__close",
  ".cs_arrow",
  ".scs_pill",
  ".scs_arrow",
  ".cs_label",
  ".cs_index",
  ".work-card__badge",
  ".service__icon",
  ".cta-card",
  ".social__card",
  ".footer__subscribe-form input",
].join(",");

/** Rounded-rectangle signed distance, in CSS pixels. Negative means inside. */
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

/**
 * Builds a data-URL displacement map for one element.
 * The bend is strongest at the rim and reaches zero at `depth` pixels inside.
 */
export function createDisplacementMap(
  width: number,
  height: number,
  radius: number,
  depth: number
): string {
  const scale = 2; // 2x for a smoother gradient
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
        // Convex bezel: full bend at the rim, flat towards the middle.
        const t = distance / depth;
        const magnitude = Math.pow(1 - t, 2.2);

        // Gradient of the distance field points outward; sample the other way.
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

function supportsFilterBackdrop(): boolean {
  if (typeof CSS === "undefined" || typeof CSS.supports !== "function") return false;
  return (
    CSS.supports("backdrop-filter", "url(#liquid)") ||
    CSS.supports("-webkit-backdrop-filter", "url(#liquid)")
  );
}

/**
 * Matches the bilalgursen/liquid-glass playground sliders: blur 0.25 (2.5px),
 * refraction 0.69, chromatic aberration 0.225, neutral saturation & brightness.
 */
const GLASS = {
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

/** Applies the effect to one element; returns null when it cannot run. */
function enhance(el: HTMLElement, defs: SVGDefsElement, index: number): LiquidTarget | null {
  const width = el.offsetWidth;
  const height = el.offsetHeight;
  if (!width || !height) return null;

  const style = getComputedStyle(el);
  const radius = parseFloat(style.borderTopLeftRadius) || 0;
  const depth = Math.min(Math.max(height * 0.42, 10), 26);
  const strength = Math.min(Math.max(height * 0.22, 4), 10) * GLASS.refraction;
  // Red bends slightly less than green and blue: that split is the fringe.
  const split = 1 - GLASS.chromAberration;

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

  if (GLASS.chromAberration > 0) {
    // Two bends, then keep red from the first and green/blue from the second.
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
  } else {
    filter.appendChild(displace);
  }

  defs.appendChild(filter);

  const apply = () => {
    const map = createDisplacementMap(width, height, radius, depth);
    if (!map) return;
    image.setAttributeNS("http://www.w3.org/1999/xlink", "href", map);
    image.setAttribute("href", map);
    const value = `blur(${GLASS.blur}px) saturate(${GLASS.saturation * 100}%) brightness(${GLASS.brightness}) url(#${id})`;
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
    const next = enhance(el, defs, index);
    if (next) targets.set(el, next);
  });
  sizer.observe(el);

  const cleanup = () => {
    sizer.disconnect();
    filter.remove();
    el.style.backdropFilter = "";
    el.style.removeProperty("-webkit-backdrop-filter");
    el.classList.remove("is-liquid");
  };

  return { filter, sizer, apply, cleanup };
}

const targets = new Map<HTMLElement, LiquidTarget>();

/* ---------- the switch ----------
   One flag controls the generated refraction for the whole page. Off means
   "no SVG filters, no inline backdrop-filter": the CSS glass stays, so the
   controls keep their rim, highlight and blur. The choice is remembered in
   localStorage and can be set for a single load with ?glass=off / ?glass=on. */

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
let stopDriver: (() => void) | null = null;

export function isLiquidGlassSupported(): boolean {
  return supportsFilterBackdrop() && typeof ResizeObserver !== "undefined";
}

/** True only when the effect is switched on and the browser can run it. */
export function isLiquidGlassEnabled(): boolean {
  return enabled && isLiquidGlassSupported();
}

export function subscribeLiquidGlass(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The user asked for less transparency, or more contrast. Solid wins. */
function wantsSolidSurfaces(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(
    "(prefers-reduced-transparency: reduce), (prefers-contrast: more)"
  ).matches;
}

function syncDriver() {
  const shouldRun = enabled && isLiquidGlassSupported() && !wantsSolidSurfaces();
  // Lets the CSS drop the SVG filter from every backdrop while it is off.
  document.documentElement.classList.toggle("glass-simple", !shouldRun);
  if (shouldRun && !stopDriver) {
    stopDriver = startDriver();
  } else if (!shouldRun && stopDriver) {
    stopDriver();
    stopDriver = null;
  }
}

/** Flips the generated refraction on or off for every control at once. */
export function setLiquidGlassEnabled(next: boolean) {
  enabled = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
  } catch {
    // Private mode: the choice just does not persist.
  }
  syncDriver();
  listeners.forEach((listener) => listener());
}

/** Mounts the driver, honouring the saved switch. Returns a cleanup function. */
export function mountLiquidGlass(): () => void {
  syncDriver();

  // Follow the user's accessibility settings while the page is open.
  const solid = window.matchMedia?.(
    "(prefers-reduced-transparency: reduce), (prefers-contrast: more)"
  );
  const onPrefChange = () => syncDriver();
  solid?.addEventListener("change", onPrefChange);

  return () => {
    solid?.removeEventListener("change", onPrefChange);
    stopDriver?.();
    stopDriver = null;
  };
}

/**
 * Scans the page, keeps the effect in sync with size changes and with elements
 * that mount later (modal, lazy sliders). Returns a cleanup function.
 */
function startDriver(): () => void {
  if (!isLiquidGlassSupported()) {
    return () => {};
  }

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg") as SVGSVGElement;
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.setAttribute("aria-hidden", "true");
  svg.style.position = "absolute";
  svg.style.pointerEvents = "none";
  const defs = document.createElementNS(NS, "defs") as SVGDefsElement;
  svg.appendChild(defs);
  document.body.appendChild(svg);

  let seed = 0;

  const scan = (root: ParentNode) => {
    root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      if (targets.has(el)) return;
      const target = enhance(el, defs, seed++);
      if (target) targets.set(el, target);
    });
  };

  scan(document);

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      record.addedNodes.forEach((node) => {
        if (!(node instanceof HTMLElement)) return;
        if (node.matches(SELECTOR)) {
          if (!targets.has(node)) {
            const target = enhance(node, defs, seed++);
            if (target) targets.set(node, target);
          }
        }
        scan(node);
      });
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });

  return () => {
    observer.disconnect();
    targets.forEach((target) => target.cleanup());
    targets.clear();
    svg.remove();
  };
}
