import { Color, PaletteType } from '../types';

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
}

export function rgbToHex(r: number, g: number, b: number): string {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

export function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255;
  g /= 255;
  b /= 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
      default: h = 0;
    }
    h /= 6;
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

export function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  h /= 360;
  s /= 100;
  l /= 100;

  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1/6) return p + (q - p) * 6 * t;
    if (t < 1/2) return q;
    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
    return p;
  };

  let r, g, b;

  if (s === 0) {
    r = g = b = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
}

export function createColor(hex: string): Color {
  const rgb = hexToRgb(hex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  return { hex, rgb, hsl };
}

export function generatePalette(baseColor: string, type: PaletteType, count: number = 5): Color[] {
  const base = createColor(baseColor);
  const { h, s, l } = base.hsl;
  const colors: Color[] = [base];

  switch (type) {
    case 'complementary':
      for (let i = 1; i < count; i++) {
        const newH = (h + 180) % 360;
        const variation = (i - 1) * 15 - 30;
        const adjustedH = (newH + variation + 360) % 360;
        const rgb = hslToRgb(adjustedH, s, l);
        colors.push(createColor(rgbToHex(rgb.r, rgb.g, rgb.b)));
      }
      break;

    case 'analogous':
      for (let i = 1; i < count; i++) {
        const offset = i * 30;
        const newH = (h + offset) % 360;
        const rgb = hslToRgb(newH, s, l);
        colors.push(createColor(rgbToHex(rgb.r, rgb.g, rgb.b)));
      }
      break;

    case 'triadic':
      for (let i = 1; i < count; i++) {
        const offset = i * 120;
        const newH = (h + offset) % 360;
        const rgb = hslToRgb(newH, s, l);
        colors.push(createColor(rgbToHex(rgb.r, rgb.g, rgb.b)));
      }
      break;

    case 'monochromatic':
      for (let i = 1; i < count; i++) {
        const newL = Math.max(10, Math.min(90, l + (i - 2) * 20));
        const rgb = hslToRgb(h, s, newL);
        colors.push(createColor(rgbToHex(rgb.r, rgb.g, rgb.b)));
      }
      break;

    case 'random':
    default:
      for (let i = 1; i < count; i++) {
        const randomH = Math.floor(Math.random() * 360);
        const randomS = 50 + Math.random() * 50;
        const randomL = 30 + Math.random() * 40;
        const rgb = hslToRgb(randomH, randomS, randomL);
        colors.push(createColor(rgbToHex(rgb.r, rgb.g, rgb.b)));
      }
      break;
  }

  return colors;
}

export function adjustColorBrightness(hex: string, brightness: number): string {
  const { r, g, b } = hexToRgb(hex);
  const { h, s } = rgbToHsl(r, g, b);
  const newRgb = hslToRgb(h, s, brightness);
  return rgbToHex(newRgb.r, newRgb.g, newRgb.b);
}

export function adjustColorSaturation(hex: string, saturation: number): string {
  const { r, g, b } = hexToRgb(hex);
  const { h, l } = rgbToHsl(r, g, b);
  const newRgb = hslToRgb(h, saturation, l);
  return rgbToHex(newRgb.r, newRgb.g, newRgb.b);
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}