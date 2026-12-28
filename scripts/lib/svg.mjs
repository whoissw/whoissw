import { readFileSync } from 'node:fs';

const fonts = JSON.parse(readFileSync(new URL('../data/fonts.json', import.meta.url), 'utf8'));
const FAMILY = { d: 'Display', b: 'Body', m: 'Code' };

export const INK = '#14161c';
export const WHITE = '#ffffff';
export const AMBER = '#ffb000';

export const n = (value) => +value.toFixed(2);
export const rect = (x, y, w, h, fill, rx = 0, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}" fill="${fill}" ${extra}/>`;
export const circle = (x, y, r, fill, extra = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${extra}/>`;
export const path = (d, fill = 'none', extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
export const stroke = (d, color, width = 2, extra = '') =>
  path(d, 'none', `stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}`);
/** Text in one of the three embedded fonts: d (display), b (body), m (code). */
export const text = (x, y, size, content, fill, font = 'b', extra = '') =>
  `<text x="${n(x)}" y="${n(y)}" font-size="${size}" class="f${font}" fill="${fill}" ${extra}>${escape(content)}</text>`;
export const group = (content, extra = '') => `<g ${extra}>${content}</g>`;
/** Inline animation. Every loop rests on its finished drawing, so it still reads with motion off. */
export const anim = (name, seconds, delay = 0, easing = 'ease-out', times = 'infinite') =>
  `class="a" style="animation:${name} ${seconds}s ${easing} ${n(delay)}s ${times} both"`;

const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function document({ width, height, label, fontsUsed, css = '', body }) {
  const faces = [...fontsUsed]
    .map((key) => `@font-face{font-family:${FAMILY[key]};src:url(data:font/woff2;base64,${fonts[FAMILY[key]]}) format("woff2")}.f${key}{font-family:${FAMILY[key]},${key === 'm' ? 'monospace' : 'sans-serif'}}`)
    .join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(width)} ${n(height)}" role="img" aria-label="${escape(label)}">
<style>
${faces}
${css}
@media (prefers-reduced-motion:reduce){.a{animation:none!important}}
</style>
${body}
</svg>
`;
}
