import { Dimensions, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { DisasterType } from '@/types/resources';
import { NDMA_COLORS } from '@/constants/theme';
import type { ComponentProps } from 'react';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

const { width: SCREEN_W } = Dimensions.get('window');
const CARD_W = SCREEN_W * 0.72;
const CARD_H = 190;
// Available width for chips inside the card (card padding 14 each side)
const CHIP_AREA_W = CARD_W - 28;

const SLUG_ICON: Record<string, IoniconName> = {
  natural:  'thunderstorm-outline',
  manmade:  'construct-outline',
  sdmas:    'map-outline',
  global:   'globe-outline',
};

// Estimate how many tags fit in MAX_LINES without overflow.
// Uses character-width approximation so no onLayout needed.
function getVisibleTags(
  items: string[],
  areaWidth: number,
  maxLines = 2,
): { visible: number; remaining: number } {
  const GAP = 6;
  const CHIP_H_PAD = 20;   // paddingHorizontal 10 × 2
  const CHAR_W = 7.2;      // approximate px per char at fontSize 10
  const BADGE_W = 38;      // width of "+N" badge

  let lineW = 0;
  let lineCount = 1;

  for (let i = 0; i < items.length; i++) {
    const chipW = items[i].length * CHAR_W + CHIP_H_PAD;
    const needed = lineW === 0 ? chipW : lineW + GAP + chipW;

    if (needed > areaWidth) {
      // wrap to next line
      lineCount++;
      if (lineCount > maxLines) {
        // This chip can't start — check if +N badge fits on previous line
        const remaining = items.length - i;
        const prevLineAfterBadge = lineW + GAP + BADGE_W;
        if (prevLineAfterBadge > areaWidth && i > 0) {
          // Remove last chip from the visible set to make room for badge
          return { visible: i - 1, remaining: remaining + 1 };
        }
        return { visible: i, remaining };
      }
      lineW = chipW;
    } else {
      lineW = needed;
    }
  }
  return { visible: items.length, remaining: 0 };
}

function DisasterCard({ item }: { item: DisasterType }) {
  const icon = SLUG_ICON[item.slug] ?? 'warning-outline';
  const { visible, remaining } = getVisibleTags(item.items, CHIP_AREA_W);

  return (
    <TouchableOpacity
      style={[styles.card, { borderTopColor: item.accentColor }]}
      onPress={() => router.push(`/disasters?type=${item.slug}` as never)}
      activeOpacity={0.8}>

      <View style={styles.titleRow}>
        <View style={[styles.iconBox, { backgroundColor: item.accentColor + '18' }]}>
          <Ionicons name={icon} size={20} color={item.accentColor} />
        </View>
        <View style={styles.titleMeta}>
          <Text style={[styles.cardTitle, { color: item.accentColor }]}>{item.title}</Text>
          <Text style={styles.cardSub} numberOfLines={1}>
            {item.description.slice(0, 45)}…
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color={NDMA_COLORS.outline} />
      </View>

      <View style={styles.chips}>
        {item.items.slice(0, visible).map((tag, i) => (
          <View key={i} style={styles.chip}>
            <Text style={styles.chipText}>{tag}</Text>
          </View>
        ))}
        {remaining > 0 && (
          <View style={styles.chipMore}>
            <Text style={styles.chipMoreText}>+{remaining}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

interface DisasterManagementListProps {
  items: DisasterType[];
}

export function DisasterManagementList({ items }: DisasterManagementListProps) {
  return (
    <FlatList
      data={items}
      keyExtractor={i => i.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => <DisasterCard item={item} />}
      contentContainerStyle={styles.list}
      snapToInterval={CARD_W + 12}
      decelerationRate="fast"
      snapToAlignment="start"
      style={{ height: CARD_H }}
    />
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 16, gap: 12, paddingRight: 32 },
  card: {
    width: CARD_W,
    height: CARD_H,
    backgroundColor: NDMA_COLORS.surfaceLowest,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: NDMA_COLORS.outlineVariant,
    borderTopWidth: 3,
    padding: 14,
    gap: 10,
    overflow: 'hidden',
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconBox: {
    width: 40, height: 40, borderRadius: 10,
    justifyContent: 'center', alignItems: 'center', flexShrink: 0,
  },
  titleMeta: { flex: 1 },
  cardTitle: { fontSize: 14, fontWeight: '700', lineHeight: 18 },
  cardSub: { fontSize: 11, color: NDMA_COLORS.onSurfaceVariant, marginTop: 2 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: {
    backgroundColor: NDMA_COLORS.surfaceContainer,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  chipText: { fontSize: 10, color: NDMA_COLORS.onSurfaceVariant },
  chipMore: {
    backgroundColor: '#ffdbcb',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  chipMoreText: { fontSize: 10, color: NDMA_COLORS.secondary, fontWeight: '700' },
});
