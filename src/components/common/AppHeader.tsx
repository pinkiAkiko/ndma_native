import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { NDMA_COLORS } from '@/constants/theme';
import { useAppSettings } from '@/context/SettingsContext';
import { useDrawer } from '@/context/DrawerContext';
import { useAlerts } from '@/hooks/useAlerts';

interface AppHeaderProps {
  showSearch?: boolean;
}

export function AppHeader({ showSearch }: AppHeaderProps) {
  const { settings, setLanguage } = useAppSettings();
  const { openDrawer } = useDrawer();
  const { alerts } = useAlerts();
  const criticalCount = alerts.filter(
    a => a.severity === 'Extreme' || a.severity === 'Severe',
  ).length;

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={NDMA_COLORS.surfaceLowest} />
      <View style={styles.bar}>
        {/* Left — hamburger + brand name */}
        <View style={styles.left}>
          <TouchableOpacity style={styles.iconBtn} onPress={openDrawer} hitSlop={HIT}>
            <Ionicons name="menu" size={24} color={NDMA_COLORS.primary} />
          </TouchableOpacity>
          <Text style={styles.brandName}>NDMA</Text>
        </View>

        {/* Right — language toggle + bell + search */}
        <View style={styles.right}>
          <TouchableOpacity
            style={styles.langPill}
            onPress={() => setLanguage(settings.language === 'en' ? 'hi' : 'en')}
            hitSlop={HIT}>
            <Text style={styles.langText}>
              {settings.language === 'en' ? 'हिं' : 'EN'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => router.push('/(tabs)/alerts' as never)}
            hitSlop={HIT}>
            <Ionicons name="notifications" size={22} color={NDMA_COLORS.primary} />
            {criticalCount > 0 && <View style={styles.dot} />}
          </TouchableOpacity>

          {showSearch && (
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => router.push('/search' as never)}
              hitSlop={HIT}>
              <Ionicons name="search" size={22} color={NDMA_COLORS.primary} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const HIT = { top: 8, bottom: 8, left: 8, right: 8 };

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: NDMA_COLORS.surfaceLowest,
    borderBottomWidth: 1,
    borderBottomColor: NDMA_COLORS.outlineVariant,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 4,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  right: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandName: {
    fontSize: 22,
    fontWeight: '800',
    color: NDMA_COLORS.primary,
    letterSpacing: -0.5,
  },
  langPill: {
    backgroundColor: NDMA_COLORS.surfaceContainerHigh,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 2,
  },
  langText: { fontSize: 12, fontWeight: '700', color: NDMA_COLORS.primary },
  dot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: NDMA_COLORS.error,
    borderWidth: 1.5,
    borderColor: NDMA_COLORS.surfaceLowest,
  },
});
