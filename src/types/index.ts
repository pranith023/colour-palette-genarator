export interface Color {
  hex: string;
  rgb: { r: number; g: number; b: number };
  hsl: { h: number; s: number; l: number };
  name?: string;
}

export interface Palette {
  id: string;
  colors: Color[];
  name: string;
  type: PaletteType;
}

export type PaletteType = 'complementary' | 'analogous' | 'triadic' | 'monochromatic' | 'random';

export type DesignMode = 'minimalist' | 'vibrant' | 'professional';

export interface InspirationPalette {
  id: string;
  name: string;
  description: string;
  colors: string[];
  source: string;
}