import { useRouter } from 'expo-router';

/** Goes back, or home when the screen was opened from a link and there's nothing to go back to. */
export function useLeave() {
  const router = useRouter();
  return () => (router.canGoBack() ? router.back() : router.replace('/'));
}
