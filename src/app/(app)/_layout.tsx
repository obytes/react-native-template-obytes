import { Redirect } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import { useTheme } from 'expo-router/react-navigation';
import * as React from 'react';
import { I18nManager } from 'react-native';

import palette from '@/components/ui/colors';
import { useAuthStore as useAuth } from '@/features/auth/use-auth-store';
import { useIsFirstTime } from '@/lib/hooks/use-is-first-time';
import { translate } from '@/lib/i18n';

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
      // iOS follows the device language, not `I18nManager`, so pass the app's direction.
      unstable_nativeProps={{ direction: I18nManager.isRTL ? 'rtl' : 'ltr' }}
    >
      <NativeTabs.Trigger name="(feed)" testID="feed-tab">
        <NativeTabs.Trigger.Icon sf="doc.text.fill" md="article" />
        <NativeTabs.Trigger.Label>{translate('tabs.feed')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="style" testID="style-tab">
        <NativeTabs.Trigger.Icon sf="circle.grid.2x2.fill" md="grid_view" />
        <NativeTabs.Trigger.Label>{translate('tabs.style')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="settings" testID="settings-tab">
        <NativeTabs.Trigger.Icon sf="gearshape.fill" md="settings" />
        <NativeTabs.Trigger.Label>{translate('tabs.settings')}</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
