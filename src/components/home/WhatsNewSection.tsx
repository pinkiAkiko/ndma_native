import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import type { NewsArticle } from '@/types/news';
import { NDMA_COLORS } from '@/constants/theme';
import { formatDateShort } from '@/utils/date';
import { useAppSettings } from '@/context/SettingsContext';

interface WhatsNewSectionProps {
  articles: NewsArticle[];
}

export function WhatsNewSection({ articles }: WhatsNewSectionProps) {
  const { t } = useAppSettings();

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{t.home.whatsNew}</Text>
      </View>
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false} nestedScrollEnabled>
        {articles.slice(0, 5).map((article, idx) => (
          <TouchableOpacity
            key={article.id}
            style={[styles.item, idx !== 0 && styles.itemBorder]}
            onPress={() => router.push(`/news/${article.id}`)}>
            <Text style={styles.date}>{formatDateShort(article.createdAt)}</Text>
            <Text style={styles.articleTitle} numberOfLines={2}>
              {article.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <TouchableOpacity style={styles.footer} onPress={() => router.push('/(tabs)/news')}>
        <Text style={styles.footerText}>{t.common.seeAll} →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: NDMA_COLORS.white,
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  header: {
    backgroundColor: NDMA_COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: { color: NDMA_COLORS.white, fontSize: 15, fontWeight: '700' },
  list: { maxHeight: 260 },
  item: { paddingHorizontal: 14, paddingVertical: 10 },
  itemBorder: { borderTopWidth: 1, borderTopColor: NDMA_COLORS.border },
  date: { fontSize: 11, color: NDMA_COLORS.secondary, marginBottom: 3 },
  articleTitle: { fontSize: 13, color: NDMA_COLORS.text.primary, lineHeight: 18 },
  footer: {
    borderTopWidth: 1,
    borderTopColor: NDMA_COLORS.border,
    paddingVertical: 10,
    alignItems: 'center',
  },
  footerText: { fontSize: 13, color: NDMA_COLORS.secondary, fontWeight: '600' },
});
