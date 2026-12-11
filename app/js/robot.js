// Kid-built robot avatars (ADR 0009) in the original Cosmo style (ADR 0010):
// egg-shaped body, star porthole, wide rounded visor with warm amber lantern eyes,
// mitten hands and rocket boots. Every style works with every color, and the eyes and
// egg body never change, so no combination looks like any existing game character.
// Styles are stored as neutral codes, never as "boy" or "girl" (privacy and UX reviews).

export const STYLES = [
  { id: 'style_a', label: 'Boy robot', detail: 'one antenna and round cheek lights' },
  { id: 'style_b', label: 'Girl robot', detail: 'two antennas and sparkle cheek lights' },
  { id: 'style_c', label: 'Just a robot', detail: 'a springy antenna and side bolts' },
];

// Each color has a spoken name and a shape cue, so children who can't tell some colors apart can still choose.
export const COLORS = [
  { id: 'orange', name: 'Sunset orange', hex: '#fb8500', cue: '●', cueName: 'circle' },
  { id: 'teal', name: 'Ocean teal', hex: '#2a9d8f', cue: '▲', cueName: 'triangle' },
  { id: 'purple', name: 'Galaxy purple', hex: '#8b5cf6', cue: '★', cueName: 'star' },
  { id: 'pink', name: 'Comet pink', hex: '#e0569b', cue: '◆', cueName: 'diamond' },
  { id: 'green', name: 'Alien green', hex: '#43a047', cue: '■', cueName: 'square' },
  { id: 'yellow', name: 'Star yellow', hex: '#f2b705', cue: '✦', cueName: 'sparkle' },
  { id: 'red', name: 'Mars red', hex: '#e63946', cue: '⬟', cueName: 'pentagon' },
  { id: 'blue', name: 'Nebula blue', hex: '#3a86ff', cue: '✚', cueName: 'plus' },
];

export const DEFAULT_ROBOT = { style: 'style_c', color: 'orange' };
const EYE = '#ffb703';
const VISOR = '#20184a';

export const styleById = (id) => STYLES.find((s) => s.id === id) || STYLES[2];
export const colorById = (id) => COLORS.find((c) => c.id === id) || COLORS[0];
export const isValidRobot = (r) => !!r && STYLES.some((s) => s.id === r.style) && COLORS.some((c) => c.id === r.color);

/** Darken a hex color by a fraction (0-1). */
export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v * (1 - amt))));
  const r = f(n >> 16); const g = f((n >> 8) & 255); const b = f(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

/** Short name a screen reader or the voice can say, e.g. "Ocean teal robot with two antennas". */
export function robotName(robot) {
  const r = isValidRobot(robot) ? robot : DEFAULT_ROBOT;
  const s = styleById(r.style);
  const antenna = { style_a: 'one antenna', style_b: 'two antennas', style_c: 'a springy antenna' }[s.id];
  return `${colorById(r.color).name} robot with ${antenna}`;
}

const star = (cx, cy, R, r) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? R : r;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
};

/**
 * The robot as a list of SVG shapes: [tag, attributes]. Pure data, so it can be tested
 * without a browser. viewBox is 0 0 120 150.
 */
export function robotParts(robot) {
  const r = isValidRobot(robot) ? robot : DEFAULT_ROBOT;
  const body = colorById(r.color).hex;
  const dark = shade(body, 0.3);
  const light = '#fff8e6';
  const parts = [];
  // Antennas (drawn first so the head covers their base).
  if (r.style === 'style_a') {
    parts.push(['line', { x1: 60, y1: 34, x2: 60, y2: 14, stroke: dark, 'stroke-width': 4, 'stroke-linecap': 'round' }]);
    parts.push(['polygon', { points: star(60, 11, 8, 3.5), fill: EYE }]);
  } else if (r.style === 'style_b') {
    parts.push(['line', { x1: 48, y1: 36, x2: 38, y2: 16, stroke: dark, 'stroke-width': 4, 'stroke-linecap': 'round' }]);
    parts.push(['line', { x1: 72, y1: 36, x2: 82, y2: 16, stroke: dark, 'stroke-width': 4, 'stroke-linecap': 'round' }]);
    parts.push(['polygon', { points: star(37, 13, 7, 3), fill: EYE }]);
    parts.push(['polygon', { points: star(83, 13, 7, 3), fill: EYE }]);
  } else {
    parts.push(['polyline', { points: '60,36 54,31 66,26 54,21 66,16 60,12', fill: 'none', stroke: dark, 'stroke-width': 3.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }]);
    parts.push(['circle', { cx: 60, cy: 9, r: 6, fill: EYE }]);
  }
  // Rocket boots and mitten hands.
  parts.push(['rect', { x: 30, y: 124, width: 24, height: 18, rx: 9, fill: dark }]);
  parts.push(['rect', { x: 66, y: 124, width: 24, height: 18, rx: 9, fill: dark }]);
  parts.push(['ellipse', { cx: 16, cy: 92, rx: 10, ry: 13, fill: dark }]);
  parts.push(['ellipse', { cx: 104, cy: 92, rx: 10, ry: 13, fill: dark }]);
  // Egg body (one piece: head and body together).
  parts.push(['path', { d: 'M60 30 C92 30 104 70 102 96 C100 122 84 134 60 134 C36 134 20 122 18 96 C16 70 28 30 60 30 Z', fill: body, stroke: dark, 'stroke-width': 3 }]);
  // Shine.
  parts.push(['ellipse', { cx: 42, cy: 46, rx: 9, ry: 5, fill: '#ffffff', opacity: 0.35, transform: 'rotate(-30 42 46)' }]);
  // Wide rounded visor with amber lantern eyes.
  parts.push(['rect', { x: 28, y: 50, width: 64, height: 32, rx: 16, fill: VISOR }]);
  parts.push(['ellipse', { cx: 47, cy: 66, rx: 7, ry: 8, fill: EYE }]);
  parts.push(['ellipse', { cx: 73, cy: 66, rx: 7, ry: 8, fill: EYE }]);
  parts.push(['circle', { cx: 49.5, cy: 63, r: 2.2, fill: light }]);
  parts.push(['circle', { cx: 75.5, cy: 63, r: 2.2, fill: light }]);
  // Style details: small and non-stereotyped (no bows, no eyelashes).
  if (r.style === 'style_a') {
    parts.push(['circle', { cx: 30, cy: 88, r: 4, fill: '#ffd6a5' }]);
    parts.push(['circle', { cx: 90, cy: 88, r: 4, fill: '#ffd6a5' }]);
  } else if (r.style === 'style_b') {
    for (const [x, y] of [[27, 87], [32, 91], [27, 94], [93, 87], [88, 91], [93, 94]]) parts.push(['circle', { cx: x, cy: y, r: 1.8, fill: '#ffd6a5' }]);
  } else {
    parts.push(['circle', { cx: 20, cy: 70, r: 4, fill: dark, stroke: light, 'stroke-width': 1.5 }]);
    parts.push(['circle', { cx: 100, cy: 70, r: 4, fill: dark, stroke: light, 'stroke-width': 1.5 }]);
  }
  // Star porthole on the tummy.
  parts.push(['circle', { cx: 60, cy: 108, r: 13, fill: light, stroke: dark, 'stroke-width': 3 }]);
  parts.push(['polygon', { points: star(60, 108, 8, 3.5), fill: EYE }]);
  // Smile under the visor.
  parts.push(['path', { d: 'M52 88 Q60 94 68 88', fill: 'none', stroke: dark, 'stroke-width': 3, 'stroke-linecap': 'round' }]);
  return parts;
}

/** Build the robot as an <svg> element (browser only). */
export function robotSvg(robot, { size = 96, label = true } = {}) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 120 150');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(Math.round(size * 1.25)));
  svg.setAttribute('class', 'robot');
  if (label) {
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', robotName(robot));
  } else svg.setAttribute('aria-hidden', 'true');
  for (const [tag, attrs] of robotParts(robot)) {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    svg.append(el);
  }
  return svg;
}
