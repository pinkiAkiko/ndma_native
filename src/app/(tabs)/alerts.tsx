import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { openBrowserAsync } from 'expo-web-browser';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AlertCard } from '@/components/alerts/AlertCard';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorView } from '@/components/common/ErrorView';
import { EmptyView } from '@/components/common/EmptyView';
import { NDMA_COLORS } from '@/constants/theme';
import { useAlerts } from '@/hooks/useAlerts';
import { useAppSettings } from '@/context/SettingsContext';
import { useDrawer } from '@/context/DrawerContext';

export default function AlertsScreen() {
  const { t } = useAppSettings();
  const { openDrawer } = useDrawer();
  const { alerts, isLoading, error, refresh } = useAlerts();

  if (isLoading) return <LoadingSpinner fullScreen message={t.common.loading} />;
  if (error) return <ErrorView message={error} onRetry={refresh} />;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.hamBtn} onPress={openDrawer}>
          <Text style={styles.hamIcon}>☰</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.title}>{t.alerts.title}</Text>
          <Text style={styles.subtitle}>{t.alerts.subtitle}</Text>
        </View>
        <TouchableOpacity
          style={styles.sachetBtn}
          onPress={() => openBrowserAsync('https://sachet.ndma.gov.in/')}>
          <Text style={styles.sachetBtnText}>Sachet →</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={alerts}
        keyExtractor={a => a.id}
        renderItem={({ item }) => <AlertCard alert={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<EmptyView message={t.alerts.noAlerts} icon="✅" />}
        onRefresh={refresh}
        refreshing={isLoading}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: NDMA_COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 12,
    backgroundColor: NDMA_COLORS.primary,
    gap: 10,
  },
  hamBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  hamIcon: { color: NDMA_COLORS.white, fontSize: 18 },
  headerCenter: { flex: 1 },
  title: { fontSize: 20, fontWeight: '700', color: NDMA_COLORS.white },
  subtitle: { fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  sachetBtn: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  sachetBtnText: { color: NDMA_COLORS.white, fontSize: 11, fontWeight: '600' },
  list: { padding: 16, paddingBottom: 120 },
});
