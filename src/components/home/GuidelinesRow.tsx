import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { DosDontsItem } from '@/types/resources';
import { NDMA_COLORS } from '@/constants/theme';
import type { ComponentProps } from 'react';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

const HAZARD_ICONS: Record<string, { icon: IoniconName; bg: string; color: string }> = {
  'Earthquake': { icon: 'layers-outline',          bg: '#ffdbcb', color: NDMA_COLORS.secondary },
  'Flood':      { icon: 'water-outline',            bg: NDMA_COLORS.primaryFixed, color: NDMA_COLORS.primary },
  'Cyclone':    { icon: 'refresh-circle-outline',   bg: NDMA_COLORS.primaryFixed, color: NDMA_COLORS.primary },
  'Heat Wave':  { icon: 'sunny-outline',            bg: '#FFF3E0', color: '#E65100' },
};

function GuidelineCard({ item }: { item: DosDontsItem }) {
  const style = HAZARD_ICONS[item.title] ?? { icon: 'warning-outline' as IoniconName, bg: NDMA_COLORS.surfaceContainer, color: NDMA_COLORS.primary };
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push('/dos-donts' as never)}
      activeOpacity={0.8}>
      <View style={[styles.iconBox, { backgroundColor: style.bg }]}>
        <Ionicons name={style.icon} size={22} color={style.color} />
      </View>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardTip} numberOfLines={2}>{item.tips[0]}</Text>
    </TouchableOpacity>
  );
}

interface GuidelinesRowProps {
  items: DosDontsItem[];
}

export function GuidelinesRow({ items }: GuidelinesRowProps) {
  return (
    <View>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Guidelines</Text>
          <Text style={styles.subtitle}>Stay safe during hazards</Text>
        </View>
        <TouchableOpacity
          style={styles.exploreBtn}
          onPress={() => router.push('/dos-donts' as never)}>
          <Text style={styles.exploreBtnText}>Explore All</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={items}
        keyExtractor={i => i.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => <GuidelineCard item={item} />}
        contentContainerStyle={styles.list}
        // Give first/last cards room to breathe at screen edges
        snapToAlignment="start"
        decelerationRate="fast"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12, paddingHorizontal: 16 },
  title: { fontSize: 18, fontWeight: '700', color: NDMA_COLORS.primary },
  subtitle: { fontSize: 13, color: NDMA_COLORS.onSurfaceVariant, marginTop: 2 },
  exploreBtn: {
    backgroundColor: '#ffdbcb',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  exploreBtnText: { fontSize: 12, color: NDMA_COLORS.secondary, fontWeight: '600' },
  list: { gap: 10, paddingHorizontal: 16, paddingRight: 32 },
  card: {
    width: 152,
    backgroundColor: NDMA_COLORS.surfaceLowest,
    borderWidth: 1,
    borderColor: NDMA_COLORS.outlineVariant,
    borderRadius: 16,
    padding: 12,
    gap: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: { fontSize: 13, fontWeight: '600', color: NDMA_COLORS.primary },
  cardTip: { fontSize: 11, color: NDMA_COLORS.onSurfaceVariant, lineHeight: 15 },
});
