import { Tabs, TabList, TabTrigger, TabSlot, TabTriggerSlotProps, TabListProps } from 'expo-router/ui';
import { Pressable, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { Colors, MaxContentWidth, NDMA_COLORS, Spacing } from '@/constants/theme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home"   href="/"        asChild><TabButton>Home</TabButton></TabTrigger>
          <TabTrigger name="alerts" href="/alerts"  asChild><TabButton>Alerts</TabButton></TabTrigger>
          <TabTrigger name="news"   href="/news"    asChild><TabButton>News</TabButton></TabTrigger>
          <TabTrigger name="more"   href="/more"    asChild><TabButton>More</TabButton></TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

export function TabButton({ children, isFocused, ...props }: TabTriggerSlotProps) {
  return (
    <Pressable {...props} style={({ pressed }) => pressed && styles.pressed}>
      <View style={[styles.btn, isFocused && styles.btnActive]}>
        <Text style={[styles.btnText, isFocused && styles.btnTextActive]}>{children}</Text>
      </View>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  return (
    <View {...props} style={styles.tabListContainer}>
      <View style={styles.inner}>
        <Text style={styles.brand}>NDMA</Text>
        {props.children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabListContainer: {
    position: 'absolute',
    width: '100%',
    padding: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: NDMA_COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: NDMA_COLORS.border,
  },
  inner: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.four,
    flexDirection: 'row',
    alignItems: 'center',
    flexGrow: 1,
    gap: Spacing.two,
    maxWidth: MaxContentWidth,
  },
  brand: {
    marginRight: 'auto',
    fontSize: 16,
    fontWeight: '800',
    color: NDMA_COLORS.primary,
  },
  pressed: { opacity: 0.7 },
  btn: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
  },
  btnActive: { backgroundColor: NDMA_COLORS.backgroundLight },
  btnText: { fontSize: 14, color: NDMA_COLORS.text.secondary, fontWeight: '500' },
  btnTextActive: { color: NDMA_COLORS.primary, fontWeight: '700' },
});
