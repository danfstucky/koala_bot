import Svg, { Path } from 'react-native-svg';

const PATHS = {
  learn: 'M4 5.5C7 4 10 4.5 12 6.5C14 4.5 17 4 20 5.5V18.5C17 17 14 17.5 12 19.5C10 17.5 7 17 4 18.5ZM12 6.5V19.5',
  prompts: 'M5 5H19Q21 5 21 7V15Q21 17 19 17H12L7 21V17H5Q3 17 3 15V7Q3 5 5 5ZM8 9.5H16M8 12.8H13',
  words: 'M4 18L8.5 6L13 18M5.6 14H11.4M20 11V18M20 14.5A3 3.4 0 1 0 20 14.6',
  settings: 'M4 7H11M17 7H20M4 17H7M13 17H20M14 4.5V9.5M10 14.5V19.5',
  close: 'M6 6L18 18M18 6L6 18',
  back: 'M15 5L8 12L15 19',
  forward: 'M9 5L16 12L9 19',
  check: 'M5 12.5L10 17.5L19 7',
  copy: 'M9 9H19V20H9ZM5 15V4H15',
  open: 'M10 5H5V19H19V14M14 4H20V10M20 4L11 13',
  star: 'M12 3.5L14.6 9L20.5 9.7L16.1 13.8L17.3 19.7L12 16.7L6.7 19.7L7.9 13.8L3.5 9.7L9.4 9Z',
  listen: 'M4 9.5H7.5L12 5.5V18.5L7.5 14.5H4ZM15.5 9A4.2 4.2 0 0 1 15.5 15M18 6.3A8 8 0 0 1 18 17.7',
  stop: 'M7 7H17V17H7Z',
  search: 'M10.5 4A6.5 6.5 0 1 0 10.5 17A6.5 6.5 0 1 0 10.5 4M15.5 15.5L20 20',
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, color, size = 24 }: { name: IconName; color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" accessible={false}>
      <Path d={PATHS[name]} stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
