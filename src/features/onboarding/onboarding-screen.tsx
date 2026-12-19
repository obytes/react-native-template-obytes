import { useRouter } from 'expo-router';
import * as React from 'react';

import {
  Button,
  FocusAwareStatusBar,
  Text,
  View,
} from '@/components/ui';
import { useIsFirstTime } from '@/lib/hooks';
import { Cover } from './components/cover';

export function OnboardingScreen() {
  const [_, setIsFirstTime] = useIsFirstTime();
  const router = useRouter();
  return (
    // Wide screens (tablets, unfolded foldables) show the cover and the text side by side.
    <View className="flex h-full items-center justify-center p-safe-or-4 md:flex-row">
      <FocusAwareStatusBar />
      <View className="w-full flex-1 md:h-full md:basis-1/2">
        <Cover />
      </View>
      <View className="items-center md:basis-1/2">
        <View className="justify-end">
          <Text
            className="my-3 text-center text-5xl font-bold"
          >
            Obytes Starter
          </Text>
          <Text
            className="mb-2 text-center text-lg text-gray-600"
          >
            The right way to build your mobile app
          </Text>

          <Text
            className="my-1 pt-6 text-left text-lg"
          >
            🚀 Production-ready
          </Text>
          <Text
            className="my-1 text-left text-lg"
          >
            🥷 Developer experience + Productivity
          </Text>
          <Text
            className="my-1 text-left text-lg"
          >
            🧩 Minimal code and dependencies
          </Text>
          <Text
            className="my-1 text-left text-lg"
          >
            💪 well maintained third-party libraries
          </Text>
        </View>
        <View className="mt-6">
          <Button
            label="Let's Get Started "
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
