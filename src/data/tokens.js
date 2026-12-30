import raw from '../styles/tokens.css?raw';
// Reads "--name: value; /* Label | Use */" lines out of tokens.css.
export const tokens = [...raw.matchAll(/--([\w-]+):\s*([^;]+);\s*\/\*\s*([^|*]+?)\s*\|\s*([^*]+?)\s*\*\//g)]
  .map(([, id, value, label, use]) => ({ id, value, label, use }));
export const colours = tokens.filter((t) => t.value.startsWith('#'));
export const fonts = tokens.filter((t) => t.id === 'display' || t.id === 'body');
export const sizes = tokens.filter((t) => t.id.startsWith('size-'));
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
