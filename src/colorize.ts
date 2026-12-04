export type Rgb = readonly [number, number, number];

export const NAMED_COLORS: Record<string, Rgb> = {
  orange: [255, 140, 0],
  red: [239, 68, 68],
  green: [34, 197, 94],
  yellow: [234, 179, 8],
  blue: [59, 130, 246],
  cyan: [6, 182, 212],
  purple: [168, 85, 247],
  magenta: [217, 70, 239],
  pink: [236, 72, 153],
  white: [255, 255, 255],
  black: [0, 0, 0],
  gray: [156, 163, 175],
  grey: [156, 163, 175],
};

export function parseColorSpec(spec: string): Rgb | null {
  const key = spec.trim().toLowerCase();
  if (NAMED_COLORS[key]) return NAMED_COLORS[key];

  if (!key.startsWith("#")) return null;
  const hex = key.slice(1);

  if (/^[0-9a-f]{6}$/.test(hex)) {
    return [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
    ];
  }
  if (/^[0-9a-f]{3}$/.test(hex)) {
    return [
      parseInt(hex[0] + hex[0], 16),
      parseInt(hex[1] + hex[1], 16),
      parseInt(hex[2] + hex[2], 16),
    ];
  }
  return null;
}

export function wrapFg(rgb: Rgb, text: string): string {
  const [r, g, b] = rgb;
  return `\x1b[38;2;${r};${g};${b}m${text}\x1b[39m`;
}

// Matches [color=name]text[/color] and [color=#hex]text[/color], tolerating an
// optional inline ANSI swatch prefix if pi-color-preview ran earlier in the chain.
const COLOR_TAG_RE =
  /\[color=(?:\x1b\[[0-9;]*m\s*\x1b\[0m\s*)?([a-zA-Z]+|#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?)\]([\s\S]*?)\[\/color\]/g;

export function applyColoredText(rendered: string): string {
  if (!rendered || typeof rendered !== "string") return rendered;

  return rendered.replace(
    COLOR_TAG_RE,
    (match, spec: string, inner: string) => {
      const rgb = parseColorSpec(spec);
      return rgb ? wrapFg(rgb, inner) : match;
    }
  );
}
