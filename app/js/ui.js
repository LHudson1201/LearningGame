// Tiny DOM helpers. Text always goes in as text nodes, never parsed as HTML.
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, String(v));
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

export function mount(root, ...nodes) {
  document.querySelectorAll('.confetti').forEach((c) => c.remove());
  root.replaceChildren(...nodes.flat());
  const focus = root.querySelector('[data-autofocus]') || root.querySelector('h1, h2');
  if (focus) {
    if (!focus.hasAttribute('tabindex') && !/^(BUTTON|INPUT|SELECT|A)$/.test(focus.tagName)) focus.setAttribute('tabindex', '-1');
    focus.focus({ preventScroll: true });
  }
  window.scrollTo(0, 0);
}

export const prefersReducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Falling stars celebration. Skipped when the device asks for reduced motion. */
export function celebrate(count = 24) {
  if (prefersReducedMotion()) return;
  const layer = h('div', { class: 'confetti', 'aria-hidden': 'true' });
  const shapes = ['⭐', '✨', '🌟', '💫'];
  for (let i = 0; i < count; i++) {
    const s = h('span', {}, shapes[i % shapes.length]);
    s.style.left = `${Math.random() * 100}%`;
    s.style.animationDelay = `${Math.random() * 0.6}s`;
    s.style.fontSize = `${1 + Math.random() * 1.5}rem`;
    layer.append(s);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 2600);
}
