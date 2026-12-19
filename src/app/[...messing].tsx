import { Link, Stack } from 'expo-router';

import { Text, View } from '@/components/ui';
import { translate } from '@/lib/i18n';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: translate('not_found.title') }} />
      <View className="flex-1 items-center justify-center p-4">
        <Text tx="not_found.message" className="mb-4 text-2xl font-bold" />

        <Link href="/" className="mt-4">
          <Text tx="not_found.go_home" className="text-blue-500 underline" />
        </Link>
      </View>
    </>
  );
}
