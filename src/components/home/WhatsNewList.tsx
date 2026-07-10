import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { NewsArticle } from '@/types/news';
import { NDMA_COLORS } from '@/constants/theme';

const MONTH_COLORS = [
  NDMA_COLORS.primaryFixed,
  '#ffdbcb',  // secondary-fixed
  '#8df8b7',  // tertiary-fixed
];

function DateBadge({ dateStr, index }: { dateStr: string; index: number }) {
  const d = new Date(dateStr);
  const month = d.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  const day = d.getDate();
  const bg = MONTH_COLORS[index % MONTH_COLORS.length];
  return (
    <View style={[styles.dateBadge, { backgroundColor: bg }]}>
      <Text style={styles.dateMonth}>{month}</Text>
      <Text style={styles.dateDay}>{day}</Text>
    </View>
  );
}

interface WhatsNewListProps {
  articles: NewsArticle[];
  onViewAll?: () => void;
}

export function WhatsNewList({ articles, onViewAll }: WhatsNewListProps) {
  return (
    <View style={styles.wrap}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>What's New</Text>
        <TouchableOpacity
          style={styles.viewAllBtn}
          onPress={onViewAll ?? (() => router.push('/(tabs)/news' as never))}>
          <Text style={styles.viewAllText}>View All</Text>
          <Ionicons name="open-outline" size={13} color={NDMA_COLORS.secondary} />
        </TouchableOpacity>
      </View>

      {/* Items */}
      {articles.slice(0, 3).map((article, idx) => (
        <TouchableOpacity
          key={article.id}
          style={styles.item}
          onPress={() => router.push(`/news/${article.id}` as never)}
          activeOpacity={0.7}>
          <DateBadge dateStr={article.createdAt} index={idx} />
          <View style={styles.itemBody}>
            <Text style={styles.itemTitle} numberOfLines={2}>{article.title}</Text>
            <Text style={styles.itemCategory}>{article.category}</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={NDMA_COLORS.outline} />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {},
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 18, fontWeight: '700', color: NDMA_COLORS.primary },
  viewAllBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  viewAllText: { fontSize: 13, color: NDMA_COLORS.secondary, fontWeight: '600' },
  item: {
    backgroundColor: NDMA_COLORS.surfaceLowest,
    borderWidth: 1,
    borderColor: NDMA_COLORS.outlineVariant,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
  },
  dateBadge: {
    width: 48,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
    flexShrink: 0,
  },
  dateMonth: { fontSize: 9, fontWeight: '600', color: NDMA_COLORS.primary, textTransform: 'uppercase' },
  dateDay: { fontSize: 18, fontWeight: '800', color: NDMA_COLORS.primary, lineHeight: 22 },
  itemBody: { flex: 1 },
  itemTitle: { fontSize: 13, fontWeight: '600', color: NDMA_COLORS.onSurface, lineHeight: 18, marginBottom: 2 },
  itemCategory: { fontSize: 11, color: NDMA_COLORS.onSurfaceVariant },
});
