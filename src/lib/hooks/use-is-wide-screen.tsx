import { useWindowDimensions } from 'react-native';

/** Keep in sync with `--breakpoint-wide` in global.css, so the hook and `wide:` always agree. */
const WIDE_SCREEN_MIN_WIDTH = 600;

/**
 * True on tablets and unfolded foldables, in both orientations.
 * Use it when a layout needs a value in JS. For styles, use the `wide:` variant.
 */
export function useIsWideScreen() {
  const { width } = useWindowDimensions();
  return width >= WIDE_SCREEN_MIN_WIDTH;
}
