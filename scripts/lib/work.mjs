import { AMBER, INK, WHITE, anim, circle, document, group, n, path, rect, stroke, text } from './svg.mjs';

const COBALT = '#2b4dff';
const BLURPLE = '#5865f2';
const TEAL = '#1fc2a7';
const TOMATO = '#ff5533';
const PINK = '#ff8cc6';
const SKY = '#74c8ff';
const PALE = '#e6eaf4';
const NIGHT = '#1b1f29';

// Each drawing receives the width of its tile and stays inside the top 176 units.

function websites(w) {
  const x = w / 2 - 232;
  const cards = [0, 1, 2].map((i) =>
    group(rect(x + 22 + i * 104, 132, 94, 44, [PINK, AMBER, TEAL][i], 7), anim('pop', 7, 0.9 + i * 0.15)),
  );
  const phone = x + 372;
  return rect(x, 24, 340, 170, WHITE, 12)
    + rect(x, 24, 340, 24, INK, 12) + rect(x, 36, 340, 12, INK)
    + [0, 1, 2].map((i) => circle(x + 16 + i * 13, 36, 4, [TOMATO, AMBER, TEAL][i])).join('')
    + rect(x + 64, 30, 180, 12, '#343a48', 6)
    + group(rect(x + 22, 62, 150, 14, INK, 4) + rect(x + 22, 82, 112, 14, INK, 4), anim('pop', 7, 0.3))
    + group(rect(x + 22, 106, 66, 17, COBALT, 8.5), anim('pop', 7, 0.6))
    + group(rect(x + 196, 60, 122, 62, SKY, 8) + path(`M${x + 196} 114l34-28 24 18 26-32 38 42v0a8 8 0 0 1-8 8h-106a8 8 0 0 1-8-8z`, COBALT) + circle(x + 222, 76, 7, AMBER), anim('pop', 7, 0.5))
    + cards.join('')
    + rect(phone, 34, 92, 164, INK, 16) + rect(phone + 6, 40, 80, 152, WHITE, 11)
    + group(rect(phone + 14, 52, 64, 44, SKY, 6) + path(`M${phone + 14} 90l18-16 13 10 14-18 19 22v2a6 6 0 0 1-6 6h-52a6 6 0 0 1-6-6z`, COBALT), anim('pop', 7, 1.2))
    + group(rect(phone + 14, 104, 54, 8, INK, 3) + rect(phone + 14, 116, 38, 8, INK, 3), anim('pop', 7, 1.35))
    + group(rect(phone + 14, 134, 64, 18, COBALT, 9), anim('pop', 7, 1.5))
    + group(rect(phone + 14, 160, 29, 24, PINK, 6) + rect(phone + 49, 160, 29, 24, AMBER, 6), anim('pop', 7, 1.65))
    + group(path(`M${x + 72} 116l0 19 5-4.5 3.5 7 4-2-3.5-7 6.5-.5z`, INK, `stroke="${WHITE}" stroke-width="1.5"`), anim('cursor', 7, 0, 'ease-in-out'));
}

function payments(w) {
  const x = w / 2 - 50;
  let modules = '';
  // Decorative pattern, not a scannable code.
  for (let i = 0; i < 81; i++) {
    const [c, r] = [i % 9, Math.floor(i / 9)];
    const corner = (c < 3 && r < 3) || (c > 5 && r < 3) || (c < 3 && r > 5);
    if (!corner && (c * 7 + r * 5 + c * r * 3) % 5 < 2) modules += rect(x + 14 + c * 8, 56 + r * 8, 7.4, 7.4, INK, 1);
  }
  for (const [c, r] of [[0, 0], [6, 0], [0, 6]]) modules += rect(x + 16 + c * 8, 58 + r * 8, 19, 19, 'none', 4, `stroke="${INK}" stroke-width="4"`) + rect(x + 22 + c * 8, 64 + r * 8, 7, 7, INK, 1.5);
  return rect(x, 20, 100, 172, INK, 18) + rect(x + 6, 26, 88, 160, WHITE, 13)
    + text(w / 2, 45, 12, 'PIX', INK, 'd', 'text-anchor="middle"') + modules
    + rect(x + 14, 140, 72, 8, '#d5dae6', 4) + rect(x + 14, 156, 72, 18, TEAL, 9)
    + group(circle(w / 2, 92, 42, INK) + stroke(`M${w / 2 - 18} 93l13 13 24-27`, TEAL, 9), anim('paid', 5, 0, 'cubic-bezier(.16,1,.3,1)'))
    + group(rect(x - 62, 62, 48, 28, INK, 14) + text(x - 38, 81, 13, 'card', WHITE, 'b', 'text-anchor="middle"'), anim('bob', 4, 0, 'ease-in-out'))
    + group(rect(x + 112, 108, 56, 28, INK, 14) + text(x + 140, 127, 13, 'wallet', WHITE, 'b', 'text-anchor="middle"'), anim('bob', 4, -2, 'ease-in-out'));
}

function databases(w) {
  const x = w / 2 - 88;
  const disk = (y, i) =>
    path(`M${x} ${y}v34a46 14 0 0 0 92 0v-34`, INK) + `<ellipse cx="${x + 46}" cy="${y}" rx="46" ry="14" fill="${i ? '#3a2a2c' : WHITE}"/>`
    + circle(x + 22, y + 29, 4, AMBER, anim('blinkSoft', 1.6, i * 0.35, 'steps(1)'));
  const table = (tx, ty, rows, color) =>
    rect(tx, ty, 78, 16 + rows * 13, WHITE, 7) + rect(tx, ty, 78, 15, color, 7) + rect(tx, ty + 8, 78, 7, color)
    + Array.from({ length: rows }, (_, i) => rect(tx + 8, ty + 21 + i * 13, 16, 5, INK, 2) + rect(tx + 30, ty + 21 + i * 13, 38 - (i % 2) * 12, 5, '#c5ccdb', 2)).join('');
  return stroke(`M${x + 92} 74h22M${x + 92} 142h12v-6h10`, INK, 3)
    + [2, 1, 0].map((i) => disk(48 + i * 42, i)).join('')
    + table(x + 114, 36, 4, COBALT) + table(x + 114, 120, 3, AMBER)
    + group(rect(x + 114, 54, 78, 13, AMBER, 0, 'opacity=".55"'), anim('scan', 3.2, 0, 'steps(4)'));
}

function apis(w) {
  const calls = [['GET', 'ranking', 200], ['POST', 'matches', 201], ['GET', 'players', 200], ['PUT', 'profile', 200], ['POST', 'webhook', 202], ['GET', 'stats', 200]];
  const color = { GET: TEAL, POST: AMBER, PUT: PINK };
  const x = w / 2 - 113;
  const rows = [...calls, ...calls].map(([method, route, status], i) => {
    const y = 26 + i * 29;
    return rect(x, y, 226, 24, '#2a303e', 7) + text(x + 10, y + 16.5, 12, method, color[method], 'm') + text(x + 52, y + 16.5, 12, `/${route}`, WHITE, 'm') + text(x + 216, y + 16.5, 12, String(status), '#9fe3b8', 'm', 'text-anchor="end"');
  }).join('');
  return `<svg x="0" y="22" width="${w}" height="170" viewBox="0 22 ${w} 170">${group(rows, anim('feed', 11, 0, 'linear'))}</svg>`;
}

function discord(w) {
  const x = w / 2 - 113;
  return circle(x + 17, 42, 17, AMBER) + rect(x + 44, 28, 58, 9, WHITE, 4)
    + rect(x + 44, 43, 92, 20, '#3d49c9', 6) + text(x + 52, 57.5, 12.5, '/play 2v2', WHITE, 'm')
    + group(
      circle(x + 17, 92, 17, INK) + rect(x + 9, 87, 16, 11, WHITE, 4) + circle(x + 14, 92.5, 2, INK) + circle(x + 20, 92.5, 2, INK)
      + rect(x + 44, 78, 40, 9, WHITE, 4) + rect(x + 89, 76, 28, 13, INK, 4) + text(x + 103, 86, 9, 'BOT', WHITE, 'd', 'text-anchor="middle"')
      + rect(x + 44, 95, 182, 56, INK, 8) + rect(x + 44, 95, 6, 56, TEAL, 3)
      + text(x + 60, 115, 13.5, 'Match found', WHITE, 'd') + rect(x + 60, 125, 126, 6, '#565d70', 3) + rect(x + 60, 136, 90, 6, '#565d70', 3),
      anim('reply', 6, 0),
    )
    + group(rect(x + 44, 158, 82, 27, TEAL, 7) + text(x + 85, 176, 13, 'Accept', INK, 'd', 'text-anchor="middle"') + rect(x + 133, 158, 82, 27, '#3d49c9', 7) + text(x + 174, 176, 13, 'Skip', WHITE, 'd', 'text-anchor="middle"'), anim('reply2', 6, 0));
}

/** A shaded icosahedron. A fifth of a turn looks identical to the start, so the loop has no seam. */
function gem(w) {
  const [cx, cy, size] = [w / 2, 107, 84];
  const ring = 2 / Math.sqrt(5);
  const vertices = [[0, 1, 0], [0, -1, 0]];
  for (let i = 0; i < 5; i++) vertices.push([ring * Math.cos((i * 2 * Math.PI) / 5), ring / 2, ring * Math.sin((i * 2 * Math.PI) / 5)]);
  for (let i = 0; i < 5; i++) vertices.push([ring * Math.cos(((i + 0.5) * 2 * Math.PI) / 5), -ring / 2, ring * Math.sin(((i + 0.5) * 2 * Math.PI) / 5)]);
  const faces = [];
  for (let i = 0; i < 5; i++) {
    const j = (i + 1) % 5;
    faces.push([0, 2 + i, 2 + j], [1, 7 + i, 7 + j], [2 + i, 2 + j, 7 + i], [7 + i, 7 + j, 2 + j]);
  }
  const FRAMES = 24;
  const tilt = 0.42;
  const pose = (frame) => vertices.map(([x, y, z]) => {
    const spin = ((frame / FRAMES) * 2 * Math.PI) / 5;
    const [rx, rz] = [x * Math.cos(spin) + z * Math.sin(spin), z * Math.cos(spin) - x * Math.sin(spin)];
    const [ry, rz2] = [y * Math.cos(tilt) - rz * Math.sin(tilt), rz * Math.cos(tilt) + y * Math.sin(tilt)];
    return [rx, ry, rz2];
  });
  const shades = ['#14161c', '#2b1f6b', '#2b4dff', '#5f7bff', '#ffb000', '#ffd46b', '#fff6dd'];
  const poses = Array.from({ length: FRAMES + 1 }, (_, f) => pose(f));
  const drawn = faces.map((face) => {
    const frames = poses.map((p) => {
      const [a, b, c] = face.map((i) => p[i]);
      const normal = a.map((v, k) => v + b[k] + c[k]);
      const length = Math.hypot(...normal);
      const light = (normal[0] * -0.45 + normal[1] * 0.65 + normal[2] * 0.62) / length;
      return {
        points: [a, b, c].map((v) => `${n(cx + v[0] * size)},${n(cy - v[1] * size)}`).join(' '),
        fill: shades[Math.max(0, Math.min(6, Math.round((light + 0.35) * 4.6)))],
        front: normal[2] > 0,
      };
    });
    if (!frames.some((f) => f.front)) return '';
    const values = (key, map = (v) => v) => frames.map((f) => map(f[key])).join(';');
    const time = 'dur="3.2s" repeatCount="indefinite"';
    return `<polygon points="${frames[0].points}" fill="${frames[0].fill}" stroke-width="1.2" stroke="${INK}" stroke-linejoin="round" visibility="${frames[0].front ? 'visible' : 'hidden'}"><animate attributeName="points" values="${values('points')}" ${time}/><animate attributeName="fill" values="${values('fill')}" ${time}/><animate attributeName="visibility" calcMode="discrete" values="${values('front', (v) => (v ? 'visible' : 'hidden'))}" ${time}/></polygon>`;
  }).join('');
  const orbit = `<ellipse cx="${cx}" cy="${cy}" rx="112" ry="26" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" transform="rotate(-14 ${cx} ${cy})"/>`;
  // SMIL ignores prefers-reduced-motion, so a still copy takes over there.
  const still = drawn.replace(/<animate [^>]*>/g, '');
  return orbit + group(drawn, 'class="moving"') + group(still, 'class="still"');
}

/** A voxel island with build pieces dropping in, one after another. */
function games(w) {
  const [ox, oy, hw, hh, step] = [w / 2 + 104, 40, 17, 8.5, 12];
  const map = [
    [0, 1, 1, 1, 1, 0, 0, 0],
    [1, 1, 2, 2, 1, 1, 0, 0],
    [1, 2, 3, 2, 1, 1, 1, 0],
    [1, 2, 2, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1],
    [0, 1, 1, 1, 1, 1, 1, 1],
    [0, 0, 1, 1, 1, 1, 2, 1],
    [0, 0, 0, 1, 1, 1, 1, 0],
  ];
  const point = (c, r, z) => [ox + (c - r) * hw, oy + (c + r) * hh - z];
  const poly = (points, fill) => path(`M${points.map((p) => p.map(n).join(' ')).join('L')}Z`, fill);
  const box = (c, r, z, h, [top, left, right]) =>
    poly([point(c, r + 1, z + h), point(c + 1, r + 1, z + h), point(c + 1, r + 1, z), point(c, r + 1, z)], left)
    + poly([point(c + 1, r, z + h), point(c + 1, r + 1, z + h), point(c + 1, r + 1, z), point(c + 1, r, z)], right)
    + poly([point(c, r, z + h), point(c + 1, r, z + h), point(c + 1, r + 1, z + h), point(c, r + 1, z + h)], top);
  const grass = ['#8be05a', '#4fae3c', '#3b8d33'];
  const water = ['#2b6dff', '#2458d6', '#1d48b3'];
  const wood = ['#ffd08a', '#d98b3a', '#b56c25'];
  const tree = (c, r, z) => {
    const [x, y] = point(c + 0.5, r + 0.5, z);
    return rect(x - 2.5, y - 12, 5, 12, '#7a4a22') + path(`M${n(x)} ${n(y - 42)}l13 32h-26z`, '#1f7a3f') + path(`M${n(x)} ${n(y - 42)}l13 32h-13z`, '#175f31');
  };
  let island = '';
  map.forEach((line, r) => line.forEach((height, c) => {
    if (!height) return void (island += box(c, r, -8, 6, water));
    island += box(c, r, -8, 8 + (height - 1) * step, grass);
    const z = (height - 1) * step;
    if ((c === 2 && r === 0) || (c === 1 && r === 4) || (c === 7 && r === 4)) island += tree(c, r, z);
    const piece = { '4-3': [0, 26], '5-3': [1, 14], '4-4': [2, 14], '5-5': [3, 26], '3-5': [4, 8] }[`${c}-${r}`];
    if (piece) island += group(box(c, r, z, piece[1], wood), anim('drop', 7, 0.4 + piece[0] * 0.35, 'cubic-bezier(.3,1.3,.5,1)'));
  }));
  const cloud = (x, y, s) => path(`M${x} ${y}a${10 * s} ${10 * s} 0 0 1 ${6 * s} ${-18 * s}a${15 * s} ${15 * s} 0 0 1 ${28 * s} ${-3 * s}a${11 * s} ${11 * s} 0 0 1 ${10 * s} ${21 * s}z`, WHITE);
  const x = w / 2 - 256;
  const code = [['CreateThread', '(function()'], ['  LoadArena', '(4)'], ['  StartRound', '()'], ['end', ')']];
  return group(cloud(w / 2 + 214, 60, 0.9), anim('drift', 12, 0, 'ease-in-out')) + group(cloud(w / 2 - 36, 54, 0.7), anim('drift', 15, -4, 'ease-in-out'))
    + island
    + rect(x, 70, 214, 104, INK, 12)
    + code.map(([a, b], i) => `<text xml:space="preserve" x="${x + 16}" y="${96 + i * 21}" font-size="13" class="fm" fill="${i === 0 || i === 3 ? PINK : AMBER}">${a}<tspan fill="${WHITE}">${b}</tspan></text>`).join('');
}

function ai(w) {
  const [cx, cy] = [w / 2, 106];
  const nodes = [[-92, -52, TEAL], [92, -52, AMBER], [-92, 52, PINK], [92, 52, SKY]];
  const icons = [
    (x, y) => stroke(`M${x - 11} ${y - 7}v14c0 3 5 5 11 5s11-2 11-5v-14M${x - 11} ${y - 7}c0 3 5 5 11 5s11-2 11-5-5-5-11-5-11 2-11 5zM${x - 11} ${y}c0 3 5 5 11 5s11-2 11-5`, INK, 2.6),
    (x, y) => stroke(`M${x - 11} ${y + 11}v-9M${x - 3} ${y + 11}v-16M${x + 5} ${y + 11}v-12M${x + 12} ${y + 11}v-22`, INK, 4),
    (x, y) => stroke(`M${x - 9} ${y - 12}h12l7 7v17h-19zM${x - 4} ${y}h9M${x - 4} ${y + 6}h9`, INK, 2.6),
    (x, y) => stroke(`M${x - 5} ${y - 9}l-9 9 9 9M${x + 5} ${y - 9}l9 9-9 9`, INK, 3),
  ];
  const line = nodes.map(([dx, dy, color], i) =>
    stroke(`M${cx} ${cy}L${cx + dx} ${cy + dy}`, '#454d60', 3)
    + stroke(`M${cx} ${cy}L${cx + dx} ${cy + dy}`, color, 5, `stroke-dasharray="14 200" ${anim('pulse', 3.2, i * 0.8, 'ease-in-out')}`)).join('');
  const spark = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * Math.PI) / 4;
    return `M${n(cx + 7 * Math.cos(angle))} ${n(cy + 7 * Math.sin(angle))}L${n(cx + 23 * Math.cos(angle))} ${n(cy + 23 * Math.sin(angle))}`;
  }).join('');
  return line + nodes.map(([dx, dy, color], i) => rect(cx + dx - 25, cy + dy - 25, 50, 50, color, 14) + icons[i](cx + dx, cy + dy)).join('')
    + circle(cx, cy, 38, TOMATO) + group(stroke(spark, WHITE, 6), `${anim('spin', 9, 0, 'linear')} transform-origin="${cx} ${cy}"`);
}

function dashboards(w) {
  const x = w / 2 - 113;
  const bars = [30, 46, 38, 62, 54, 80, 72].map((h, i) =>
    `<g transform="translate(${x + 18 + i * 17} 172)">${rect(0, -h, 11, h, i === 5 ? TOMATO : COBALT, 3, anim('grow', 6, i * 0.09, 'cubic-bezier(.16,1,.3,1)'))}</g>`).join('');
  const donut = (from, length, color) => `<circle cx="${x + 186}" cy="58" r="22" fill="none" stroke="${color}" stroke-width="13" pathLength="100" stroke-dasharray="${length} 100" stroke-dashoffset="${-from}" transform="rotate(-90 ${x + 186} 58)"/>`;
  return rect(x, 22, 138, 164, WHITE, 12) + text(x + 16, 50, 21, '+28%', INK, 'd') + rect(x + 16, 60, 58, 6, '#c5ccdb', 3) + bars
    + rect(x + 146, 22, 80, 74, INK, 12) + donut(0, 58, TEAL) + donut(58, 27, AMBER) + donut(85, 15, PINK)
    + rect(x + 146, 104, 80, 82, COBALT, 12)
    + stroke(`M${x + 157} 168l14-16 13 8 14-26 17-10`, WHITE, 4, `pathLength="100" stroke-dasharray="100" ${anim('draw', 6, 0.4, 'ease-out')}`);
}

function servers(w) {
  const x = w / 2 - 105;
  const unit = (y, i) => rect(x, y, 116, 46, INK, 9) + [0, 1, 2].map((k) => rect(x + 14 + k * 11, y + 13, 6, 20, '#434a5a', 3)).join('')
    + circle(x + 84, y + 23, 5, TEAL, anim('blinkSoft', 1.3, i * 0.4, 'steps(1)')) + circle(x + 100, y + 23, 5, i === 1 ? TOMATO : TEAL, anim('blinkSoft', 1.9, i * 0.3, 'steps(1)'));
  const steps = ['build', 'test', 'live'].map((name, i) => {
    const y = 44 + i * 54;
    return circle(x + 150, y, 13, INK) + group(circle(x + 150, y, 13, i === 2 ? TOMATO : COBALT) + stroke(`M${x + 144} ${y}l4.5 4.5 8-9`, WHITE, 3), anim('pop', 6, 0.4 + i * 0.7)) + text(x + 171, y + 5, 14, name, INK, 'd');
  }).join('');
  return [0, 1, 2].map((i) => unit(22 + i * 54, i)).join('') + stroke(`M${x + 150} 57v28M${x + 150} 111v28`, INK, 4) + steps;
}

function video(w) {
  const x = w / 2 - 252;
  const clip = (cx, y, width, color) => rect(x + cx, y, width, 21, color, 5);
  const wave = Array.from({ length: 82 }, (_, i) => {
    const h = 2 + 10 * Math.abs(Math.sin(i * 0.47) * Math.cos(i * 0.13));
    return `M${n(x + 8 + i * 6)} ${n(180.5 - h / 2)}v${n(h)}`;
  }).join('');
  return rect(x, 20, 172, 92, INK, 10) + `<svg x="${x + 6}" y="26" width="160" height="80" viewBox="0 0 160 80">${rect(0, 0, 160, 80, COBALT, 6)}${group(circle(80, 40, 23, AMBER) + circle(74, 34, 23, '#ffd46b', 'opacity=".55"'), anim('bounce', 2.4, 0, 'ease-in-out'))}${rect(0, 68, 160, 12, INK)}</svg>`
    + rect(x + 184, 20, 98, 92, INK, 10) + stroke(`M${x + 198} 96c34 0 20-60 70-60`, PINK, 4) + rect(x + 194, 92, 8, 8, WHITE, 2) + rect(x + 264, 32, 8, 8, WHITE, 2)
    + rect(x + 294, 20, 210, 92, INK, 10)
    + ['3D scene', 'motion', 'sound', 'render'].map((label, i) => circle(x + 312, 38 + i * 19, 4.5, [AMBER, PINK, TEAL, SKY][i]) + text(x + 325, 42.5 + i * 19, 13, label, WHITE) + rect(x + 396, 35 + i * 19, 92, 6, '#434a5a', 3) + rect(x + 396, 35 + i * 19, [70, 48, 82, 60][i], 6, [AMBER, PINK, TEAL, SKY][i], 3)).join('')
    + rect(x, 120, 504, 70, INK, 10)
    + clip(8, 126, 120, AMBER) + clip(132, 126, 86, PINK) + clip(222, 126, 150, SKY) + clip(376, 126, 120, AMBER)
    + clip(60, 150, 96, WHITE) + clip(200, 150, 70, TEAL) + clip(330, 150, 110, WHITE)
    + stroke(wave, TEAL, 2.4)
    + group(rect(x + 8, 116, 3, 78, WHITE, 1.5) + path(`M${x + 3} 114h13v7l-6.5 6-6.5-6z`, WHITE), anim('play', 9, 0, 'linear'));
}

function design(w) {
  const x = w / 2 - 113;
  const handle = (hx, hy) => rect(hx - 4, hy - 4, 8, 8, WHITE, 1.5, `stroke="${INK}" stroke-width="2.5"`);
  return rect(x, 26, 130, 100, WHITE, 0, `stroke="${INK}" stroke-width="2.5"`)
    + text(x + 14, 96, 66, 'Aa', INK, 'd') + [[0, 26], [130, 26], [0, 126], [130, 126]].map(([hx, hy]) => handle(x + hx, hy)).join('')
    + [TOMATO, AMBER, PINK, COBALT].map((color, i) => rect(x + (i * 34), 144, 28, 40, color, 8, anim('bob', 3, -i * 0.4, 'ease-in-out'))).join('')
    + rect(x + 148, 26, 78, 42, INK, 21) + group(circle(x + 169, 47, 15, AMBER), anim('toggle', 4, 0, 'cubic-bezier(.65,0,.35,1)'))
    + rect(x + 148, 80, 78, 104, INK, 14) + stroke(`M${x + 162} 168c36 0 12-72 50-72`, WHITE, 4) + stroke(`M${x + 162} 168h30M${x + 212} 96h-30`, '#6b7386', 2)
    + circle(x + 162, 168, 5, AMBER) + circle(x + 212, 96, 5, AMBER);
}

// span 2 fills two columns. The order fits both the three-column and the two-column layout.
const TILES = [
  { title: 'Websites & web apps', detail: 'Next.js, React, SEO, three languages, light and fast', color: COBALT, on: WHITE, span: 2, draw: websites },
  { title: 'Payments', detail: 'PIX, card, wallets, payouts', color: TEAL, on: INK, draw: payments },
  { title: 'Databases', detail: 'Modeling, tuning, migrations', color: TOMATO, on: INK, draw: databases },
  { title: 'APIs & real time', detail: 'REST, webhooks, auth, queues', color: NIGHT, on: WHITE, draw: apis },
  { title: 'Discord bots', detail: 'Matchmaking, tickets, automation', color: BLURPLE, on: WHITE, draw: discord },
  { title: 'Interactive 3D', detail: 'Three.js, Blender, WebGL', color: PINK, on: INK, draw: gem },
  { title: 'Games', detail: 'FiveM scripts in Lua, Fortnite maps in Verse', color: SKY, on: INK, span: 2, draw: games },
  { title: 'AI & MCP', detail: 'Assistants wired to real tools', color: NIGHT, on: WHITE, draw: ai },
  { title: 'Dashboards', detail: 'Admin panels and analytics', color: PALE, on: INK, draw: dashboards },
  { title: 'Servers & deploy', detail: 'Docker, CI, monitoring', color: AMBER, on: INK, draw: servers },
  { title: 'Video & motion', detail: '3D scenes, product films and sound, rendered from code', color: TOMATO, on: INK, span: 2, draw: video },
  { title: 'Interface design', detail: 'Design systems, type, motion', color: TEAL, on: INK, draw: design },
];

export const workNames = TILES.map((tile) => `${tile.title} (${tile.detail})`).join('; ');

const CSS = `.a{transform-box:view-box}.still{display:none}
@media (prefers-reduced-motion:reduce){.moving{display:none}.still{display:inline}}
@keyframes pop{0%{opacity:0;transform:translateY(12px)}8%,92%{opacity:1;transform:none}100%{opacity:0;transform:none}}
@keyframes cursor{0%,25%{transform:translate(150px,70px)}45%,80%{transform:none}50%{transform:scale(1)}100%{transform:translate(150px,70px)}}
@keyframes paid{0%,38%{opacity:0;transform:translateY(16px)}48%,92%{opacity:1;transform:none}100%{opacity:0;transform:none}}
@keyframes bob{0%,100%{transform:translateY(-4px)}50%{transform:translateY(5px)}}
@keyframes blinkSoft{0%,60%{opacity:1}61%,100%{opacity:.25}}
@keyframes scan{from{transform:none}to{transform:translateY(52px)}}
@keyframes feed{from{transform:none}to{transform:translateY(-174px)}}
@keyframes reply{0%,12%{opacity:0;transform:translateY(10px)}20%,94%{opacity:1;transform:none}100%{opacity:0}}
@keyframes reply2{0%,26%{opacity:0;transform:translateY(10px)}34%,94%{opacity:1;transform:none}100%{opacity:0}}
@keyframes drop{0%{opacity:0;transform:translateY(-60px)}7%,94%{opacity:1;transform:none}100%{opacity:0;transform:none}}
@keyframes drift{0%,100%{transform:translateX(-12px)}50%{transform:translateX(14px)}}
@keyframes pulse{0%{stroke-dashoffset:14}60%,100%{stroke-dashoffset:-120}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes grow{0%{transform:scaleY(0)}14%,94%{transform:none}100%{transform:scaleY(0)}}
@keyframes draw{0%{stroke-dashoffset:100}25%,94%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}
@keyframes bounce{0%,100%{transform:translate(-34px,4px)}50%{transform:translate(34px,-6px)}}
@keyframes play{from{transform:none}to{transform:translateX(486px)}}
@keyframes toggle{0%,40%{transform:none}50%,90%{transform:translateX(36px)}100%{transform:none}}`;

export function work(small) {
  const [unit, gap] = [274, 13];
  const columns = small ? 2 : 3;
  const height = small ? 258 : 262;
  const width = columns * unit + (columns - 1) * gap;
  // On phones the last single tile stretches, so the grid has no hole.
  const tiles = small ? TILES.map((tile, i) => (i === TILES.length - 1 ? { ...tile, span: 2 } : tile)) : TILES;
  const order = small ? [0, 1, 2, 3, 4, 7, 5, 6, 8, 9, 10, 11].map((i) => tiles[i]) : tiles;
  let [column, row] = [0, 0];
  let body = '';
  for (const { title, detail, color, on, span = 1, draw } of order) {
    if (column + span > columns) [column, row] = [0, row + 1];
    const w = span * unit + (span - 1) * gap;
    const label = small
      ? text(20, height - 22, 24, title, on, 'd', 'letter-spacing="-.7"')
      : text(20, height - 35, 21, title, on, 'd', 'letter-spacing="-.3"') + text(20, height - 15, 13.5, detail, on, 'b', 'opacity=".86"');
    body += `<svg x="${column * (unit + gap)}" y="${row * (height + gap)}" width="${w}" height="${height}" viewBox="0 0 ${w} ${height}">${rect(0, 0, w, height, color, 20)}${draw(w)}${label}</svg>\n`;
    column += span;
    if (column >= columns) [column, row] = [0, row + 1];
  }
  return document({ width, height: (row + (column ? 1 : 0)) * (height + gap) - gap, label: workNames, fontsUsed: 'dbm', css: CSS, body });
}

export function contact(small) {
  const [width, height] = small ? [480, 150] : [848, 132];
  const arrow = group(stroke(`M${width - 92} ${height / 2}h50m-20-20l20 20-20 20`, INK, 8), anim('nudge', 2.2, 0, 'ease-in-out'));
  return document({
    width, height, label: 'Got an idea? Email Rafael.', fontsUsed: 'db',
    css: '@keyframes nudge{0%,100%{transform:none}50%{transform:translateX(9px)}}',
    body: rect(0, 0, width, height, AMBER, 22) + text(30, height / 2 + 4, small ? 38 : 44, 'Got an idea?', INK, 'd', 'letter-spacing="-1"') + text(33, height / 2 + 32, small ? 20 : 18, 'Tell me about it by email', INK) + arrow,
  });
}
