import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { ActivityItem } from '@/types/resources';
import { NDMA_COLORS } from '@/constants/theme';
import { formatDateShort } from '@/utils/date';

function ActivityCard({ item }: { item: ActivityItem }) {
  return (
    <View style={styles.card}>
      <View style={styles.imgPlaceholder}>
        <Text style={styles.imgIcon}>📸</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.category}>{item.category ?? 'Activity'}</Text>
        <Text style={styles.title} numberOfLines={3}>{item.title}</Text>
        <Text style={styles.date}>{formatDateShort(item.date)}</Text>
      </View>
    </View>
  );
}

interface ActivitiesSectionProps {
  items: ActivityItem[];
}

export function ActivitiesSection({ items }: ActivitiesSectionProps) {
  return (
    <FlatList
      data={items}
      keyExtractor={i => i.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => <ActivityCard item={item} />}
      contentContainerStyle={{ gap: 12, paddingHorizontal: 4 }}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    width: 200,
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  imgPlaceholder: {
    height: 120,
    backgroundColor: NDMA_COLORS.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imgIcon: { fontSize: 32 },
  info: { padding: 10 },
  category: { fontSize: 11, color: NDMA_COLORS.secondary, fontWeight: '600', marginBottom: 4 },
  title: { fontSize: 13, color: NDMA_COLORS.text.primary, lineHeight: 18, fontWeight: '500' },
  date: { fontSize: 11, color: NDMA_COLORS.text.secondary, marginTop: 6 },
});
