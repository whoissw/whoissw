import { AMBER, INK, anim, document, n, text } from './svg.mjs';

const TILE = '#eb9c00';
const TOP = '#fff6dd';
const SIDE = '#6b4700';

/** A year of contributions as a city: one block per day, taller on busier days. */
function skyline(weeks, { x, y, along, across, tallest }) {
  const counts = weeks.flatMap((week) => week.contributionDays.map((day) => day.contributionCount)).sort((a, b) => a - b);
  const ceiling = counts[Math.floor(counts.length * 0.97)] || 1;
  const gap = 0.86;
  const at = (col, row) => [x + col * along[0] + row * across[0], y + col * along[1] + row * across[1]];
  let blocks = '';
  weeks.forEach((week, col) => {
    for (const day of week.contributionDays) {
      const row = day.weekday;
      const [a, b, c, d] = [at(col, row), at(col + gap, row), at(col + gap, row + gap), at(col, row + gap)];
      const top = `M${[a, b, c, d].map((p) => p.map(n).join(' ')).join('L')}Z`;
      if (!day.contributionCount) {
        blocks += `<path d="${top}" fill="${TILE}"/>`;
        continue;
      }
      const h = n(5 + (tallest - 5) * Math.min(1, day.contributionCount / ceiling) ** 0.8);
      const delay = `animation-delay:${n(0.15 + col * (1.3 / weeks.length) + row * 0.035)}s`;
      const face = (from, vector, fill) =>
        `<g transform="matrix(${n(vector[0] * gap)} ${n(vector[1] * gap)} 0 1 ${n(from[0])} ${n(from[1])})"><rect class="a s" style="${delay}" y="${-h}" width="1" height="${h}" fill="${fill}"/></g>`;
      blocks += face(d, along, INK) + face(c, [-across[0], -across[1]], SIDE);
      blocks += `<g transform="translate(0 ${-h})"><path class="a t" style="--h:${h}px;${delay}" d="${top}" fill="${TOP}"/></g>`;
    }
  });
  return blocks;
}

export function hero(calendar, small) {
  const width = small ? 480 : 848;
  const height = small ? 470 : 410;
  const total = calendar.totalContributions.toLocaleString('en-US');
  const city = small
    ? skyline(calendar.weeks.slice(-26), { x: 72, y: 168, along: [14.6, 3.6], across: [-7, 10], tallest: 88 })
    : skyline(calendar.weeks.slice(-53), { x: 62, y: 118, along: [14, 3.1], across: [-6.4, 9.4], tallest: 88 });
  const right = `text-anchor="end"`;
  const body = `<rect width="${width}" height="${height}" rx="22" fill="${AMBER}"/>
${city}
${small
    ? text(30, 62, 40, total, INK, 'd') + text(30, 86, 17, 'contributions in the last year', INK)
      + text(26, 408, 92, 'Rafael', INK, 'd', 'letter-spacing="-3"') + text(30, 440, 22, 'Full-stack developer', INK)
    : text(816, 66, 46, total, INK, 'd', right) + text(816, 90, 15.5, 'contributions in the last year', INK, 'b', right)
      + text(30, 346, 96, 'Rafael', INK, 'd', 'letter-spacing="-3.5"') + text(35, 378, 21, 'Full-stack developer', INK)}`;
  return document({
    width,
    height,
    label: `Rafael, full-stack developer. ${total} contributions in the last year, drawn as a city.`,
    fontsUsed: 'db',
    css: `.s{animation:rise .7s cubic-bezier(.16,1,.3,1) both}.t{animation:lift .7s cubic-bezier(.16,1,.3,1) both}
@keyframes rise{from{transform:scaleY(0)}to{transform:none}}
@keyframes lift{from{transform:translateY(var(--h))}to{transform:none}}`,
    body,
  });
}
