import type { ViewProps } from 'react-native';
import * as React from 'react';
import { View } from 'react-native';
import { twMerge } from 'tailwind-merge';

/**
 * Wrapper for forms, text and settings. It keeps the content at a readable width on
 * tablets and unfolded foldables, and clear of a status bar on the side of the screen.
 */
export function ScreenContent({ className, ...props }: ViewProps) {
  return (
    <View className="flex-1 px-safe">
      <View className={twMerge('w-full max-w-xl flex-1 self-center', className)} {...props} />
    </View>
  );
}
