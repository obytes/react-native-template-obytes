import { useRouter } from 'expo-router';
import * as React from 'react';

import {
  Button,
  FocusAwareStatusBar,
  Text,
  View,
} from '@/components/ui';
import { useIsFirstTime } from '@/lib/hooks';
import { translate } from '@/lib/i18n';
import { Cover } from './components/cover';

export function OnboardingScreen() {
  const [_, setIsFirstTime] = useIsFirstTime();
  const router = useRouter();
  return (
    // Wide screens in landscape show the cover and the text side by side. In portrait they stack.
    <View className="flex h-full items-center justify-center p-safe-or-4 md:landscape:flex-row">
      <FocusAwareStatusBar />
      <View className="w-full flex-1 md:landscape:h-full md:landscape:basis-1/2">
        <Cover />
      </View>
      <View className="items-center md:landscape:basis-1/2">
        <View className="justify-end">
          <Text
            tx="onboarding.title"
            className="my-3 text-center text-5xl font-bold"
          />
          <Text
            tx="onboarding.subtitle"
            className="mb-2 text-center text-lg text-gray-600"
          />

          <Text
            tx="onboarding.production_ready"
            className="my-1 pt-6 text-left text-lg"
          />
          <Text
            tx="onboarding.developer_experience"
            className="my-1 text-left text-lg"
          />
          <Text
            tx="onboarding.minimal_code"
            className="my-1 text-left text-lg"
          />
          <Text
            tx="onboarding.maintained_libraries"
            className="my-1 text-left text-lg"
          />
        </View>
        <View className="mt-6">
          <Button
            label={translate('onboarding.get_started')}
            onPress={() => {
              setIsFirstTime(false);
              router.replace('/login');
            }}
          />
        </View>
      </View>
    </View>
  );
}
