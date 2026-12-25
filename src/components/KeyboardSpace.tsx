import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';

/**
 * Makes room for the keyboard on Android, where the window doesn't resize for it.
 * On iPhone, the scroll view inside does this with `automaticallyAdjustKeyboardInsets`, which also brings the field into view.
 */
export function KeyboardSpace({ children }: { children: ReactNode }) {
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'android' ? 'padding' : undefined} style={{ flex: 1 }}>
      {children}
    </KeyboardAvoidingView>
  );
}
