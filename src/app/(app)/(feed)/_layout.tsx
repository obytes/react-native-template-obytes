import { Link, Stack } from 'expo-router';
import * as React from 'react';

import { Pressable, Text } from '@/components/ui';
import { translate } from '@/lib/i18n';

export default function FeedLayout() {
  return (
    <Stack screenOptions={{ headerTransparent: false }}>
      <Stack.Screen
        name="index"
        options={{
          title: translate('feed.title'),
          headerRight: () => <CreateNewPostLink />,
        }}
      />
    </Stack>
  );
}

function CreateNewPostLink() {
  return (
    <Link href="/feed/add-post" asChild>
      <Pressable>
        <Text tx="feed.create" className="px-3 text-primary-300" />
      </Pressable>
    </Link>
  );
}
