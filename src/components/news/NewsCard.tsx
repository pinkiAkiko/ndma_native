import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import type { NewsArticle } from '@/types/news';
import { NDMA_COLORS } from '@/constants/theme';
import { Badge } from '@/components/common/Badge';
import { formatDateShort } from '@/utils/date';

interface NewsCardProps {
  article: NewsArticle;
  compact?: boolean;
}

export function NewsCard({ article, compact }: NewsCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, compact && styles.compact]}
      onPress={() => router.push(`/news/${article.id}`)}>
      {!compact && (
        <View style={styles.imgPlaceholder}>
          <Text style={styles.imgIcon}>📰</Text>
        </View>
      )}
      <View style={styles.body}>
        <View style={styles.meta}>
          <Badge label={article.category} small />
          <Text style={styles.date}>{formatDateShort(article.createdAt)}</Text>
        </View>
        <Text style={styles.title} numberOfLines={compact ? 2 : 3}>
          {article.title}
        </Text>
        {!compact && (
          <Text style={styles.summary} numberOfLines={2}>
            {article.summary}
          </Text>
        )}
        <Text style={styles.readMore}>Read More →</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  compact: { flexDirection: 'row' },
  imgPlaceholder: {
    height: 150,
    backgroundColor: NDMA_COLORS.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imgIcon: { fontSize: 40 },
  body: { padding: 14, flex: 1 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  date: { fontSize: 11, color: NDMA_COLORS.text.muted },
  title: { fontSize: 15, fontWeight: '600', color: NDMA_COLORS.text.primary, lineHeight: 21, marginBottom: 6 },
  summary: { fontSize: 13, color: NDMA_COLORS.text.secondary, lineHeight: 19, marginBottom: 8 },
  readMore: { fontSize: 12, color: NDMA_COLORS.secondary, fontWeight: '600' },
});
