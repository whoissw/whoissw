import { readFileSync } from 'node:fs';
import { document, group, path, rect, text } from './svg.mjs';

const groups = JSON.parse(readFileSync(new URL('../data/stack.json', import.meta.url), 'utf8'));

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.299 * r + 0.587 * g + 0.114 * b;
};

export const stackNames = groups.flatMap((g) => g.items.map((i) => i.name)).join(', ');

export function stack(theme, small) {
  const columns = small ? 5 : 9;
  const width = small ? 440 : 848;
  const tile = small ? 58 : 60;
  const pitch = (width - tile) / (columns - 1);
  const rowHeight = tile + 34;
  const [title, label] = theme === 'dark' ? ['#f0f3f6', '#a5adb8'] : ['#1f2328', '#59636e'];
  let y = 0;
  let body = '';
  for (const { group: name, items } of groups) {
    body += text(0, y + 20, small ? 21 : 19, name, title, 'd');
    y += 38;
    items.forEach((item, i) => {
      const x = (i % columns) * pitch;
      const top = y + Math.floor(i / columns) * rowHeight;
      // Near-black brands would vanish on GitHub's dark page.
      const color = luminance(item.color) < 0.13 && theme === 'dark' ? '#2b313b' : item.color;
      const icon = luminance(color) > 0.68 ? '#14161c' : '#ffffff';
      body += group(
        rect(0, 0, tile, tile, color, 15) + path(item.path, icon, `transform="translate(${tile / 2 - 15.6} ${tile / 2 - 15.6}) scale(1.3)"`),
        `transform="translate(${x.toFixed(2)} ${top})"`,
      ) + text(x + tile / 2, top + tile + 17, small ? 13 : 12.5, item.name, label, 'b', 'text-anchor="middle"');
    });
    y += Math.ceil(items.length / columns) * rowHeight + 14;
  }
  return document({ width: width + 10, height: y - 14, label: stackNames, fontsUsed: 'db', body: group(body, 'transform="translate(3 0)"') });
}
