#!/usr/bin/env node
/**
 * WCAG 2.2 AA contrast of the design tokens (light and dark).
 * Reads the values from src/styles/tokens.css itself, so changing a colour
 * re-checks it here. No dependencies.
 *
 *   npm run check:contrast
 *
 * Text pairs need 4.5:1 (1.4.3). Control boundaries and the focus ring need
 * 3:1 against the ground (1.4.11). --ds-border (dividers) is decoration and is
 * not checked; --ds-gray-400 is checked only as a line colour, never as text.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const css = readFileSync(
  fileURLToPath(new URL("../src/styles/tokens.css", import.meta.url)),
  "utf8",
);

/** Declarations of the first rule whose selector is exactly `sel`. */
function block(sel) {
  const i = css.indexOf(`\n${sel} {`);
  if (i < 0) throw new Error(`no block ${sel}`);
  const body = css.slice(css.indexOf("{", i) + 1, css.indexOf("\n}", i));
  const out = {};
  for (const m of body.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    out[m[1]] = m[2].trim();
  }
  return out;
}

const light = block(":root");
const dark = { ...light, ...block(".dark") };

function resolve(vars, name) {
  let v = vars[name];
  for (let n = 0; v?.startsWith("var(") && n < 5; n++) v = vars[v.slice(4, -1)];
  if (!v?.startsWith("#")) throw new Error(`cannot resolve ${name} (${v})`);
  return v;
}
function lum(hex) {
  const h = hex.slice(1);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const f = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function ratio(a, b) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

const GROUNDS = ["--ds-bg", "--ds-surface", "--ds-surface-2"];
// [foreground, grounds, minimum, label]
const PAIRS = [
  ["--ds-fg", GROUNDS, 4.5, "text"],
  ["--ds-fg-muted", GROUNDS, 4.5, "muted text"],
  ["--ds-primary", GROUNDS, 4.5, "link"],
  ["--ds-primary-fg", ["--ds-primary", "--ds-primary-hover"], 4.5, "text on primary"],
  ["--ds-border-strong", GROUNDS, 3, "control boundary"],
  ["--ds-ring", GROUNDS, 3, "focus ring"],
];
// the neutral scale is defined for light screens only
const LIGHT_ONLY = [
  ["--ds-gray-500", ["--ds-bg", "--ds-gray-50", "--ds-gray-100"], 4.5, "gray-500 text"],
  ["--ds-gray-600", ["--ds-bg", "--ds-gray-50", "--ds-gray-100"], 4.5, "gray-600 text"],
  ["--ds-gray-400", ["--ds-bg", "--ds-gray-50", "--ds-gray-100"], 3, "gray-400 line"],
];

let ok = true;
for (const [mode, vars, pairs] of [
  ["light", light, [...PAIRS, ...LIGHT_ONLY]],
  ["dark", dark, PAIRS],
]) {
  for (const [fg, grounds, min, label] of pairs) {
    for (const bg of grounds) {
      const a = resolve(vars, fg);
      const b = resolve(vars, bg);
      const r = ratio(a, b);
      const pass = r >= min;
      if (!pass) ok = false;
      console.log(
        `${pass ? "✓" : "✗"} ${mode}: ${label} ${fg} on ${bg} ${r.toFixed(2)}:1 (needs ${min}) ${a} / ${b}`,
      );
    }
  }
}
// static.css repeats the dark values for prefers-color-scheme; keep them equal
const stat = readFileSync(
  fileURLToPath(new URL("../src/styles/static.css", import.meta.url)),
  "utf8",
);
const media = stat.slice(stat.indexOf(":root:not(.light) {"), stat.indexOf("}", stat.indexOf(":root:not(.light) {")));
const darkOwn = block(".dark");
for (const [k, v] of Object.entries(darkOwn)) {
  const same = new RegExp(`${k}\\s*:\\s*${v.replace(/[()#]/g, "\\$&")};`).test(media);
  if (!same) ok = false;
  if (!same) console.log(`✗ static.css dark block: ${k} should be ${v}`);
}

if (!ok) {
  console.error("\ncontrast check failed");
  process.exit(1);
}
