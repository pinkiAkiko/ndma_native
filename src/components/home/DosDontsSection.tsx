import { useState } from 'react';
import { Dimensions, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { DosDontsItem } from '@/types/resources';
import { NDMA_COLORS } from '@/constants/theme';

const CARD_W = Dimensions.get('window').width * 0.70;

function DosDontsCard({ item }: { item: DosDontsItem }) {
  const [tab, setTab] = useState<'dos' | 'donts'>('dos');
  const points = tab === 'dos' ? item.dos : item.donts;
  const tabAccent = tab === 'dos' ? '#2E7D32' : '#C62828';

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.title}</Text>
      </View>

      {/* Toggle tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, tab === 'dos' && { borderBottomColor: '#2E7D32', borderBottomWidth: 2 }]}
          onPress={() => setTab('dos')}>
          <Text style={[styles.tabLabel, tab === 'dos' && { color: '#2E7D32', fontWeight: '700' }]}>
            ✓  Do's
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, tab === 'donts' && { borderBottomColor: '#C62828', borderBottomWidth: 2 }]}
          onPress={() => setTab('donts')}>
          <Text style={[styles.tabLabel, tab === 'donts' && { color: '#C62828', fontWeight: '700' }]}>
            ✕  Don'ts
          </Text>
        </TouchableOpacity>
      </View>

      {/* Points */}
      <View style={styles.points}>
        {points.slice(0, 4).map((p, i) => (
          <View key={i} style={styles.point}>
            <View style={[styles.pointIcon, { backgroundColor: tabAccent }]}>
              <Text style={styles.pointIconText}>{tab === 'dos' ? '✓' : '✕'}</Text>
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
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: NDMA_COLORS.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 9,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabLabel: { fontSize: 13, color: NDMA_COLORS.text.muted, fontWeight: '500' },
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
