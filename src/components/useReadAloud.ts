import { useFocusEffect } from 'expo-router';
import * as Speech from 'expo-speech';
import { useCallback, useRef, useState } from 'react';
import { AppState, Platform } from 'react-native';

/** Some browsers have no speech. */
export const canReadAloud = () => Platform.OS !== 'web' || 'speechSynthesis' in globalThis;

/**
 * Reads the words on a screen aloud. Stops when they change, or when the reader leaves the screen or the app.
 * Starting again on the same words picks up from the piece it was stopped in.
 */
export function useReadAloud(lines: string[]) {
  const text = lines.join('\n');
  const [speaking, setSpeaking] = useState(false);
  // Goes up whenever speech starts or stops, so a late callback from an earlier run is ignored.
  const run = useRef(0);
  // The piece being read, or the one to start from next.
  const place = useRef(0);

  const stop = useCallback(() => {
    run.current++;
    setSpeaking(false);
    Speech.stop().catch(() => {});
  }, []);

  useFocusEffect(
    useCallback(() => {
      const before = run.current;
      const app = AppState.addEventListener('change', (state) => {
        if (state === 'background') stop();
      });
      return () => {
        app.remove();
        place.current = 0;
        // Nothing was read here, so there is nothing to stop.
        if (run.current !== before) stop();
      };
      // `text` is listed so new words end the old reading.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [text, stop]),
  );

  const start = async () => {
    const id = ++run.current;
    const whenCurrent = (then: () => void) => () => {
      if (id === run.current) then();
    };
    setSpeaking(true);
    const android = Platform.OS === 'android';
    // Stopping doesn't clear what Android queues while its speech engine starts, so wait for the engine first.
    // Asking for the voices is how to tell that it's ready.
    if (android) await Speech.getAvailableVoicesAsync().catch(() => {});
    if (id !== run.current) return;
    // One piece at a time gives a natural pause between them, and keeps each within Android's length limit.
    const pieces = text.split('\n').filter((t) => t.trim());
    const from = place.current;
    pieces.slice(from).forEach((piece, i) =>
      Speech.speak(piece, {
        // Android only takes a language here. With a region it falls back to the phone's own language.
        language: android ? 'en' : 'en-US',
        onDone: whenCurrent(() => {
          const next = from + i + 1;
          const finished = next === pieces.length;
          place.current = finished ? 0 : next;
          if (finished) setSpeaking(false);
        }),
        // Also drops the pieces still waiting.
        onError: whenCurrent(stop),
      }),
    );
  };

  return { speaking, toggle: speaking ? stop : () => void start() };
}
