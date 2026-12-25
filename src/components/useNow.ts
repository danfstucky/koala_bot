import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { AppState } from 'react-native';

/** The time when the screen last came into view, including when the app is reopened. */
export function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useFocusEffect(
    useCallback(() => {
      const update = () => setNow(Date.now());
      update();
      const app = AppState.addEventListener('change', (state) => {
        if (state === 'active') update();
      });
      return () => app.remove();
    }, []),
  );
  return now;
}
