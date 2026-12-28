import { Stack, useLocalSearchParams } from 'expo-router';
import * as React from 'react';

import {
  ActivityIndicator,
  FocusAwareStatusBar,
  ScreenContent,
  Text,
  View,
} from '@/components/ui';
import { translate } from '@/lib/i18n';
import { usePost } from './api';

export function PostDetailScreen() {
  const screenOptions = {
    title: translate('feed.post'),
    headerBackTitle: translate('feed.title'),
  };
  const local = useLocalSearchParams<{ id: string }>();

  const { data, isPending, isError } = usePost({
    variables: { id: local.id },
  });

  if (isPending) {
    return (
      <View className="flex-1 justify-center p-3">
        <Stack.Screen options={screenOptions} />
        <FocusAwareStatusBar />
        <ActivityIndicator />
      </View>
    );
  }
  if (isError) {
    return (
      <View className="flex-1 justify-center p-3">
        <Stack.Screen options={screenOptions} />
        <FocusAwareStatusBar />
        <Text tx="feed.post_error" className="text-center" />
      </View>
    );
  }

  return (
    <ScreenContent className="p-3">
      <Stack.Screen options={screenOptions} />
      <FocusAwareStatusBar />
      <Text className="text-xl">{data.title}</Text>
      <Text>
        {data.body}
        {' '}
      </Text>
    </ScreenContent>
  );
}
