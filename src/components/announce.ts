import { AccessibilityInfo } from 'react-native';

/** Speaks a message to VoiceOver and TalkBack users. Queued, so it does not cut off what is being read. */
export function announce(message: string) {
  AccessibilityInfo.announceForAccessibilityWithOptions(message, { queue: true });
}
