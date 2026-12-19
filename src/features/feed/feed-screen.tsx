import type { Post } from './api';
import { FlashList } from '@shopify/flash-list';

import * as React from 'react';
import { EmptyList, FocusAwareStatusBar, Text, View } from '@/components/ui';
import { useIsWideScreen } from '@/lib/hooks';
import { usePosts } from './api';
import { PostCard } from './components/post-card';

export function FeedScreen() {
  const { data, isPending, isError } = usePosts();
  const isWideScreen = useIsWideScreen();
  const renderItem = React.useCallback(
    ({ item }: { item: Post }) => <PostCard {...item} />,
    [],
  );

  if (isError) {
    return (
      <View>
        <Text>Error Loading data</Text>
      </View>
    );
  }
  return (
    // Unfolded foldables show the status bar on the side of the screen.
    <View className="flex-1 px-safe">
      <FocusAwareStatusBar />
      <FlashList
        data={data}
        numColumns={isWideScreen ? 2 : 1}
        renderItem={renderItem}
        keyExtractor={(_, index) => `item-${index}`}
        ListEmptyComponent={<EmptyList isLoading={isPending} />}
      />
    </View>
  );
}
