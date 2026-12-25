/* eslint-env jest */
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('expo-clipboard', () => ({ setStringAsync: jest.fn() }));
jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(() => Promise.resolve()),
  getAvailableVoicesAsync: jest.fn(() => Promise.resolve([])),
}));
jest.mock('expo-haptics', () => ({ selectionAsync: jest.fn(() => Promise.resolve()) }));
jest.mock('@/components/announce', () => ({ announce: jest.fn() }));
// expo-router/testing-library loads this file, but the version in reanimated 4.7.1 throws under Jest.
jest.mock('react-native-reanimated/mock', () => ({
  __esModule: true,
  default: { View: require('react-native').View, createAnimatedComponent: (component) => component },
  FadeInRight: { duration: () => undefined },
}));
