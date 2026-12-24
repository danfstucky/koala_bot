/** The phone's own font (San Francisco or Roboto), so only the weight changes. */
export const weights = { regular: '400', bold: '700' } as const;

const light = {
  bg: '#EAF2EF',
  surface: '#FFFFFF',
  sunken: '#DCE8E3',
  ink: '#15302A',
  inkSoft: '#48605A',
  line: '#C9D9D3',
  primary: '#1C5F4F',
  onPrimary: '#FFFFFF',
  blossom: '#C2344F',
  blossomSoft: '#FBE3E6',
  good: '#1C6B45',
  goodSoft: '#D8F0E1',
  sky: '#CFE5E4',
  leaf: '#5E9C84',
  leafDeep: '#3B7763',
  trunk: '#D9C9B8',
  trunkShade: '#C2AE9A',
};

export type Colors = typeof light;

const dark: Colors = {
  bg: '#0E1B18',
  surface: '#182A25',
  sunken: '#22382F',
  ink: '#EAF3EF',
  inkSoft: '#A9BFB7',
  line: '#2E463E',
  primary: '#93D6BF',
  onPrimary: '#0C2A22',
  blossom: '#FF93A5',
  blossomSoft: '#43222A',
  good: '#8EDCB0',
  goodSoft: '#1B3D2B',
  sky: '#16322F',
  leaf: '#4C8A73',
  leafDeep: '#2F6352',
  trunk: '#7D6F63',
  trunkShade: '#64584E',
};

export const palettes = { light, dark };

export const space = { xs: 4, s: 8, m: 16, l: 24, xl: 32, xxl: 48 } as const;
export const radius = { s: 10, m: 16, l: 26, pill: 999 } as const;
/** Keeps lines readable on tablets. */
export const MAX_WIDTH = 620;
