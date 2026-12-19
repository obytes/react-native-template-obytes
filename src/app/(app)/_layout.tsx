import { Redirect } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import { useTheme } from 'expo-router/react-navigation';
import * as React from 'react';

import palette from '@/components/ui/colors';
import { useAuthStore as useAuth } from '@/features/auth/use-auth-store';
import { useIsFirstTime } from '@/lib/hooks/use-is-first-time';

export default function TabLayout() {
  const status = useAuth(state => state.status);
  const [isFirstTime] = useIsFirstTime();
  const { colors, dark } = useTheme();

  if (isFirstTime) {
    return <Redirect href="/onboarding" />;
  }
  if (status === 'signOut') {
    return <Redirect href="/login" />;
  }
  return (
    <NativeTabs
      tintColor={colors.primary}
      // Android only: iOS 26+ draws its own tab bar background.
      backgroundColor={colors.card}
      indicatorColor={dark ? palette.charcoal[700] : palette.primary[50]}
    >
      <NativeTabs.Trigger name="(feed)" testID="feed-tab">
        <NativeTabs.Trigger.Icon sf="doc.text.fill" md="article" />
        <NativeTabs.Trigger.Label>Feed</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="style" testID="style-tab">
        <NativeTabs.Trigger.Icon sf="circle.grid.2x2.fill" md="grid_view" />
        <NativeTabs.Trigger.Label>Style</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="settings" testID="settings-tab">
        <NativeTabs.Trigger.Icon sf="gearshape.fill" md="settings" />
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
