import { Dimensions, FlatList, StyleSheet, Text, View } from 'react-native';
import type { DosDontsItem } from '@/types/resources';
import { NDMA_COLORS } from '@/constants/theme';

const CARD_W = Dimensions.get('window').width * 0.70;

// The real Drupal content is one combined safety-tips list per hazard, not
// separate Do's/Don'ts lists — so this renders a single list, no tab toggle.
function DosDontsCard({ item }: { item: DosDontsItem }) {
  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.title}</Text>
      </View>

      {/* Points */}
      <View style={styles.points}>
        {item.tips.slice(0, 4).map((p, i) => (
          <View key={i} style={styles.point}>
            <View style={[styles.pointIcon, { backgroundColor: NDMA_COLORS.primary }]}>
              <Text style={styles.pointIconText}>{i + 1}</Text>
            </View>
            <Text style={styles.pointText} numberOfLines={2}>{p}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

interface DosDontsSectionProps {
  items: DosDontsItem[];
}

export function DosDontsSection({ items }: DosDontsSectionProps) {
  return (
    <FlatList
      data={items}
      keyExtractor={i => i.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => <DosDontsCard item={item} />}
      contentContainerStyle={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 16, gap: 12 },
  card: {
    width: CARD_W,
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 14,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 5,
  },
  cardHeader: {
    backgroundColor: NDMA_COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  cardTitle: { color: NDMA_COLORS.white, fontSize: 14, fontWeight: '700' },
  points: { padding: 12, gap: 8 },
  point: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  pointIcon: {
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
    marginTop: 1,
  },
  pointIconText: { color: NDMA_COLORS.white, fontSize: 9, fontWeight: '800' },
  pointText: { flex: 1, fontSize: 12, color: NDMA_COLORS.text.primary, lineHeight: 17 },
});
