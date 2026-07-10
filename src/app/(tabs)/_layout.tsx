import { StyleSheet, View } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NDMA_COLORS } from '@/constants/theme';
import type { ComponentProps } from 'react';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

function TabIcon({ focused, active, inactive }: {
  focused: boolean;
  active: IoniconName;
  inactive: IoniconName;
}) {
  return (
    <View style={[styles.pill, focused && styles.pillActive]}>
      <Ionicons
        name={focused ? active : inactive}
        size={22}
        color={focused ? NDMA_COLORS.primary : '#9E9E9E'}
      />
    </View>
  );
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  // Tab bar height = icon area + label area + phone's bottom safe-area inset
  const TAB_HEIGHT = 56 + insets.bottom;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: NDMA_COLORS.primary,
        tabBarInactiveTintColor: '#9E9E9E',
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: NDMA_COLORS.outlineVariant,
          backgroundColor: NDMA_COLORS.surfaceLowest,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.07,
          shadowRadius: 6,
          height: TAB_HEIGHT,
          // Top padding = icon/label area; bottom = home-indicator / gesture bar
          paddingTop: 6,
          paddingBottom: insets.bottom + 6,
        },
        tabBarLabelStyle: { fontSize: 10, fontWeight: '700' },
        tabBarItemStyle: { borderRadius: 20, marginHorizontal: 2 },
      }}>

      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} active="home" inactive="home-outline" />
          ),
        }}
      />

      <Tabs.Screen
        name="alerts"
        options={{
          title: 'Alerts',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} active="notifications" inactive="notifications-outline" />
          ),
        }}
      />

      <Tabs.Screen
        name="resources"
        options={{
          title: 'Resources',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} active="folder-open" inactive="folder-open-outline" />
          ),
        }}
      />

      <Tabs.Screen
        name="videos"
        options={{
          title: 'Videos',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} active="videocam" inactive="videocam-outline" />
          ),
        }}
      />

      <Tabs.Screen
        name="more"
        options={{
          title: 'More',
          tabBarIcon: ({ focused }) => (
            <View style={[styles.pill, focused && styles.pillActive]}>
              <Ionicons name="menu" size={24} color={focused ? NDMA_COLORS.primary : '#9E9E9E'} />
            </View>
          ),
        }}
      />

      {/* News is navigable but not shown in the tab bar */}
      <Tabs.Screen name="news" options={{ href: null }} />

    </Tabs>
  );
}

const styles = StyleSheet.create({
  pill: {
    width: 52,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pillActive: { backgroundColor: NDMA_COLORS.primaryFixed },
});
