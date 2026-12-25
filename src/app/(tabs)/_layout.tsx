import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/Icon';
import { useSettings } from '@/state/store';
import { weights } from '@/theme';

const TABS: { name: string; title: string; icon: IconName }[] = [
  { name: 'index', title: 'Learn', icon: 'learn' },
  { name: 'prompts', title: 'Prompts', icon: 'prompts' },
  { name: 'words', title: 'Glossary', icon: 'words' },
  { name: 'settings', title: 'Settings', icon: 'settings' },
];

export default function TabsLayout() {
  const { colors } = useSettings();
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.inkSoft,
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: { fontWeight: weights.bold, fontSize: 14, lineHeight: 18 },
        // The bar has a fixed height, so its labels stay one size.
        tabBarAllowFontScaling: false,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.line, height: 68 + insets.bottom, paddingTop: 6 },
        sceneStyle: { backgroundColor: colors.bg },
      }}>
      {TABS.map((t) => (
        <Tabs.Screen
          key={t.name}
          name={t.name}
          options={{ title: t.title, tabBarIcon: ({ color }) => <Icon name={t.icon} color={color as string} size={26} /> }}
        />
      ))}
    </Tabs>
  );
}
