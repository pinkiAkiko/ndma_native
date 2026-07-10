import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { openBrowserAsync } from 'expo-web-browser';
import type { Alert } from '@/types/alerts';
import { NDMA_COLORS } from '@/constants/theme';
import { formatRelativeDate } from '@/utils/date';

const SEV_COLORS: Record<string, { bg: string; dot: string }> = {
  Extreme: { bg: '#FFEBEE', dot: '#B71C1C' },
  Severe:  { bg: '#FFF3E0', dot: '#E65100' },
  Moderate:{ bg: '#E3F2FD', dot: '#1565C0' },
  Minor:   { bg: '#E8F5E9', dot: '#2E7D32' },
  Unknown: { bg: '#F5F5F5', dot: '#757575' },
};

function AlertChip({ item }: { item: Alert }) {
  const sev = SEV_COLORS[item.severity] ?? SEV_COLORS.Unknown;
  return (
    <TouchableOpacity
      style={[styles.chip, { backgroundColor: sev.bg }]}
      onPress={() => openBrowserAsync(item.link)}
      activeOpacity={0.8}>
      <View style={[styles.dot, { backgroundColor: sev.dot }]} />
      <View style={styles.chipBody}>
        <Text style={styles.chipCategory}>{item.category}  ·  {item.state ?? ''}</Text>
        <Text style={styles.chipTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.chipDate}>{formatRelativeDate(item.pubDate)}</Text>
      </View>
    </TouchableOpacity>
  );
}

interface AlertsRowProps {
  alerts: Alert[];
}

export function AlertsRow({ alerts }: AlertsRowProps) {
  if (!alerts.length) return null;
  return (
    <FlatList
      data={alerts}
      keyExtractor={a => a.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => <AlertChip item={item} />}
      contentContainerStyle={styles.list}
      ListFooterComponent={
        <TouchableOpacity
          style={styles.seeAllCard}
          onPress={() => router.push('/(tabs)/alerts' as never)}>
          <Text style={styles.seeAllText}>See All{'\n'}Alerts</Text>
          <Text style={styles.seeAllArrow}>→</Text>
        </TouchableOpacity>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { gap: 12, paddingHorizontal: 16 },
  chip: {
    width: 200,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    gap: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 5,
  },
  dot: { width: 8, height: 8, borderRadius: 4, marginTop: 5, flexShrink: 0 },
  chipBody: { flex: 1 },
  chipCategory: { fontSize: 10, color: NDMA_COLORS.text.muted, fontWeight: '600', marginBottom: 4, textTransform: 'uppercase' },
  chipTitle: { fontSize: 13, color: NDMA_COLORS.text.primary, fontWeight: '600', lineHeight: 18 },
  chipDate: { fontSize: 10, color: NDMA_COLORS.text.muted, marginTop: 6 },
  seeAllCard: {
    width: 90,
    borderRadius: 14,
    backgroundColor: NDMA_COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    padding: 14,
  },
  seeAllText: { color: NDMA_COLORS.white, fontSize: 12, fontWeight: '700', textAlign: 'center' },
  seeAllArrow: { color: NDMA_COLORS.white, fontSize: 20, fontWeight: '300' },
});
