/** What the reader can change about the koala once they've passed the final quiz. */
export const FURS = {
  gray: { label: 'Gray', fur: '#8FA0AA', shade: '#73858F' },
  honey: { label: 'Honey', fur: '#DDA94F', shade: '#BE8A33' },
  blossom: { label: 'Blossom', fur: '#E296AC', shade: '#C6758D' },
  sky: { label: 'Sky', fur: '#7DB0DA', shade: '#5B90BC' },
  leaf: { label: 'Gum leaf', fur: '#7DB593', shade: '#5B9674' },
  lavender: { label: 'Lavender', fur: '#A795D0', shade: '#8874B4' },
} as const;

export const HATS = {
  none: 'No hat',
  cap: 'Graduation cap',
  party: 'Party hat',
  sun: 'Sun hat',
  beanie: 'Beanie',
  crown: 'Crown',
  flowers: 'Flower crown',
} as const;

export type Fur = keyof typeof FURS;
export type Hat = keyof typeof HATS;
export type Look = { fur: Fur; hat: Hat };

export const FUR_IDS = Object.keys(FURS) as Fur[];
export const HAT_IDS = Object.keys(HATS) as Hat[];

export const PLAIN: Look = { fur: 'gray', hat: 'none' };
/** Put on the first time someone passes the final quiz. */
export const GRADUATE: Look = { fur: 'gray', hat: 'cap' };
