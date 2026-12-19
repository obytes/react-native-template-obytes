import { useWindowDimensions } from 'react-native';

/**
 * Same width as Tailwind's `sm` breakpoint, so `useIsWideScreen()` and `sm:` always agree.
 * Tablets and unfolded foldables are wider than this, phones in portrait are not.
 */
const WIDE_SCREEN_MIN_WIDTH = 640;

/** Use it when a layout needs a value in JS. For styles, use the `sm:` variant. */
export function useIsWideScreen() {
  const { width } = useWindowDimensions();
  return width >= WIDE_SCREEN_MIN_WIDTH;
}
