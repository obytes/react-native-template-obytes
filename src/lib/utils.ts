import { Linking } from 'react-native';

export async function openLinkInBrowser(url: string) {
  if (await Linking.canOpenURL(url))
    await Linking.openURL(url);
}
